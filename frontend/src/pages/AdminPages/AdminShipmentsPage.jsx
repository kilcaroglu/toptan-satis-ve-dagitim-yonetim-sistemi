
import { useCallback, useEffect, useMemo, useState } from "react";
import "./AdminShipmentsPage.css";

const API_URL = "http://localhost:4000";

const STATUS_OPTIONS = [
  { value: "PLANNED", label: "Planlandı" },
  { value: "PREPARING", label: "Hazırlanıyor" },
  { value: "ON_THE_WAY", label: "Yola çıktı" },
  { value: "DELIVERED", label: "Teslim edildi" },
  { value: "CANCELLED", label: "İptal edildi" }
];

const DAY_NAMES = [
  "Pazar", "Pazartesi", "Salı", "Çarşamba",
  "Perşembe", "Cuma", "Cumartesi"
];

function dateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseDate(value) {
  const [year, month, day] = String(value).slice(0, 10).split("-").map(Number);
  return new Date(year, month - 1, day);
}

function getWeekStart(date) {
  const result = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const day = result.getDay();
  const difference = day === 0 ? -6 : 1 - day;
  result.setDate(result.getDate() + difference);
  return result;
}

function addDays(date, amount) {
  const result = new Date(date);
  result.setDate(result.getDate() + amount);
  return result;
}

function formatDate(value) {
  if (!value) return "-";

  return parseDate(value).toLocaleDateString("tr-TR", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  });
}

function formatWeekRange(start, end) {
  const startText = start.toLocaleDateString("tr-TR", {
    day: "2-digit",
    month: "long"
  });

  const endText = end.toLocaleDateString("tr-TR", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  });

  return `${startText} – ${endText}`;
}

function getStatusLabel(status) {
  return STATUS_OPTIONS.find(item => item.value === status)?.label || status;
}

function getStatusClass(status) {
  return `shipment-status shipment-status-${String(status || "").toLowerCase()}`;
}

export default function AdminShipmentsPage({ session }) {
  const token = session?.token;

  const [shipments, setShipments] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [personnel, setPersonnel] = useState([]);
  const [routes, setRoutes] = useState([]);

  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [weekStart, setWeekStart] = useState(() => getWeekStart(new Date()));
  const [statusFilter, setStatusFilter] = useState("ALL");

  const [selectedShipment, setSelectedShipment] = useState(null);
  const [selectedVehicle, setSelectedVehicle] = useState("");
  const [selectedPersonnel, setSelectedPersonnel] = useState([]);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newShipment, setNewShipment] = useState({
    route_id: "",
    shipment_date: ""
  });

  const request = useCallback(async (path, options = {}) => {
    const response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        ...options.headers
      }
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(data.message || "İşlem gerçekleştirilemedi.");
    }

    return data;
  }, [token]);

  const loadData = useCallback(async () => {
    if (!token) {
      setError("Oturum anahtarı bulunamadı. Lütfen yeniden giriş yapın.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");

    try {
      // Önce önümüzdeki 7 günün eksik sevkiyatlarını oluştur.
      await request("/shipments/generate-week", {
        method: "POST"
      });

      // Ardından güncel verileri getir.
      const [shipmentData, vehicleData, personnelData, routeData] =
        await Promise.all([
          request("/shipments"),
          request("/vehicles"),
          request("/admin/distributors"),
          request("/routes")
        ]);

      setShipments(Array.isArray(shipmentData) ? shipmentData : []);
      setVehicles(Array.isArray(vehicleData) ? vehicleData : []);
      setPersonnel(Array.isArray(personnelData) ? personnelData : []);
      setRoutes(Array.isArray(routeData) ? routeData : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [request, token]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const weekEnd = useMemo(() => addDays(weekStart, 6), [weekStart]);
  const weekStartKey = dateKey(weekStart);
  const weekEndKey = dateKey(weekEnd);
  const currentWeekStartKey = dateKey(getWeekStart(new Date()));

  const weekShipments = useMemo(() => {
    return shipments
      .filter(shipment => {
        const shipmentDate = String(shipment.shipment_date || "").slice(0, 10);

        return shipmentDate >= weekStartKey && shipmentDate <= weekEndKey;
      })
      .sort((a, b) => {
        return String(b.shipment_date).localeCompare(String(a.shipment_date));
      });
  }, [shipments, weekStartKey, weekEndKey]);

  const filteredShipments = useMemo(() => {
    if (statusFilter === "ALL") return weekShipments;

    return weekShipments.filter(
      shipment => shipment.status === statusFilter
    );
  }, [weekShipments, statusFilter]);

  const activeVehicles = vehicles.filter(vehicle => vehicle.active);
  const activePersonnel = personnel.filter(person => person.active);

  const summary = useMemo(() => ({
    total: weekShipments.length,
    planned: weekShipments.filter(item => item.status === "PLANNED").length,
    preparing: weekShipments.filter(item => item.status === "PREPARING").length,
    onTheWay: weekShipments.filter(item => item.status === "ON_THE_WAY").length,
    delivered: weekShipments.filter(item => item.status === "DELIVERED").length,
    cancelled: weekShipments.filter(item => item.status === "CANCELLED").length
  }), [weekShipments]);

  function changeWeek(amount) {
    setWeekStart(current => addDays(current, amount * 7));
  }

  function showCurrentWeek() {
    setWeekStart(getWeekStart(new Date()));
  }

  function openAssignment(shipment) {
    setSelectedShipment(shipment);
    setSelectedVehicle(
      shipment.vehicle_id ? String(shipment.vehicle_id) : ""
    );

    const currentPersonnel = Array.isArray(shipment.personnel)
      ? shipment.personnel.map(person => person.id)
      : [];

    setSelectedPersonnel(currentPersonnel);
    setError("");
    setSuccess("");
  }

  function togglePersonnel(personId) {
    setSelectedPersonnel(current => {
      if (current.includes(personId)) {
        return current.filter(id => id !== personId);
      }

      return [...current, personId];
    });
  }

  async function createShipment(event) {
    event.preventDefault();

    if (!newShipment.route_id || !newShipment.shipment_date) {
      setError("Rota ve sevkiyat tarihi seçmelisiniz.");
      return;
    }

    setBusy(true);
    setError("");
    setSuccess("");

    try {
      await request("/shipments", {
        method: "POST",
        body: JSON.stringify({
          route_id: Number(newShipment.route_id),
          shipment_date: newShipment.shipment_date
        })
      });

      setShowCreateModal(false);
      setNewShipment({ route_id: "", shipment_date: "" });
      setSuccess("Manuel sevkiyat oluşturuldu.");
      await loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function saveAssignments() {
    if (!selectedShipment) return;

    setBusy(true);
    setError("");
    setSuccess("");

    try {
      await request(`/shipments/${selectedShipment.id}/vehicle`, {
        method: "PATCH",
        body: JSON.stringify({
          vehicle_id: selectedVehicle ? Number(selectedVehicle) : null
        })
      });

      await request(`/shipments/${selectedShipment.id}/personnel`, {
        method: "PUT",
        body: JSON.stringify({
          driver_ids: selectedPersonnel
        })
      });

      setSelectedShipment(null);
      setSuccess("Araç ve personel atamaları kaydedildi.");
      await loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function updateStatus(shipment, status) {
    setBusy(true);
    setError("");
    setSuccess("");

    try {
      await request(`/shipments/${shipment.id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status })
      });

      setSuccess("Sevkiyat durumu güncellendi.");
      await loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  function getVehicleName(shipment) {
    const vehicle = vehicles.find(
      item => Number(item.id) === Number(shipment.vehicle_id)
    );

    return vehicle?.plate || shipment.vehicle_plate || "Araç atanmadı";
  }

  function getPersonnelNames(shipment) {
    if (!Array.isArray(shipment.personnel) || !shipment.personnel.length) {
      return "Personel atanmadı";
    }

    return shipment.personnel
      .map(person => `${person.name} (${person.role === "DRIVER" ? "Şoför" : "Dağıtıcı"})`)
      .join(", ");
  }

  return (
    <div className="shipments-page">
      <div className="shipments-heading">
        <div>
          <span className="shipments-eyebrow">DAĞITIM VE LOJİSTİK</span>
          <h2>Sevkiyat Yönetimi</h2>
          <p>Haftalık sevkiyatları, araçları ve dağıtım personelini yönetin.</p>
        </div>

        <div className="shipments-heading-actions">
          <button
            className="shipment-button shipment-button-secondary"
            onClick={loadData}
            disabled={loading || busy}
          >
            ↻ Yenile
          </button>

          <button
            className="shipment-button shipment-button-secondary"
            onClick={() => setShowCreateModal(true)}
            disabled={busy}
          >
            + İstisnai Sevkiyat
          </button>
        </div>
      </div>

      {error && (
        <div className="shipment-alert shipment-alert-error">
          {error}
          <button onClick={() => setError("")}>×</button>
        </div>
      )}

      {success && (
        <div className="shipment-alert shipment-alert-success">
          {success}
          <button onClick={() => setSuccess("")}>×</button>
        </div>
      )}

      <div className="shipment-summary-grid">
        <div className="shipment-summary-card">
          <span>Bu haftaki sevkiyat</span>
          <strong>{summary.total}</strong>
        </div>
        <div className="shipment-summary-card">
          <span>Planlandı</span>
          <strong>{summary.planned}</strong>
        </div>
        <div className="shipment-summary-card">
          <span>Hazırlanıyor</span>
          <strong>{summary.preparing}</strong>
        </div>
        <div className="shipment-summary-card">
          <span>Yola çıktı</span>
          <strong>{summary.onTheWay}</strong>
        </div>
        <div className="shipment-summary-card">
          <span>Teslim edildi</span>
          <strong>{summary.delivered}</strong>
        </div>
        <div className="shipment-summary-card">
          <span>İptal edildi</span>
          <strong>{summary.cancelled}</strong>
        </div>
      </div>

      <div className="shipment-week-navigation">
        <button
          className="shipment-week-button"
          onClick={() => changeWeek(-1)}
          aria-label="Önceki hafta"
        >
          ‹
        </button>

        <div className="shipment-week-label">
          <span>GÖRÜNTÜLENEN HAFTA</span>
          <strong>{formatWeekRange(weekStart, weekEnd)}</strong>
        </div>

        <button
          className="shipment-week-button"
          onClick={() => changeWeek(1)}
          aria-label="Sonraki hafta"
        >
          ›
        </button>

        {weekStartKey !== currentWeekStartKey && (
          <button
            className="shipment-week-current"
            onClick={showCurrentWeek}
          >
            Bu haftaya dön
          </button>
        )}
      </div>

      <div className="shipments-toolbar">
        <div>
          <h3>Haftalık Sevkiyatlar</h3>
          <p>
            {filteredShipments.length} / {weekShipments.length} sevkiyat gösteriliyor
          </p>
        </div>

        <div className="shipment-filters">
          <label>
            <span>Durum filtresi</span>
            <select
              value={statusFilter}
              onChange={event => setStatusFilter(event.target.value)}
            >
              <option value="ALL">Tüm durumlar</option>
              {STATUS_OPTIONS.map(status => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select>
          </label>

          <button
            className="shipment-clear-filter"
            onClick={() => setStatusFilter("ALL")}
          >
            Filtreyi temizle
          </button>
        </div>
      </div>

      {loading ? (
        <div className="shipment-empty">Sevkiyatlar yükleniyor...</div>
      ) : filteredShipments.length === 0 ? (
        <div className="shipment-empty">
          <div>🚚</div>
          <strong>Bu hafta sevkiyat bulunamadı</strong>
          <p>
            Bu haftada kayıtlı sevkiyat yok veya seçtiğiniz duruma uygun kayıt bulunamadı.
          </p>
        </div>
      ) : (
        <div className="shipment-list">
          {filteredShipments.map(shipment => {
            const shipmentDate = parseDate(shipment.shipment_date);

            return (
              <article className="shipment-card" key={shipment.id}>
                <div className="shipment-card-top">
                  <div>
                    <span className="shipment-number">
                      SEVKİYAT #{shipment.id}
                    </span>
                    <h3>{shipment.route_name || "Rota bilgisi yok"}</h3>
                    <p>
                      {DAY_NAMES[shipmentDate.getDay()]}
                      {" · "}
                      {formatDate(shipment.shipment_date)}
                    </p>
                  </div>

                  <span className={getStatusClass(shipment.status)}>
                    {getStatusLabel(shipment.status)}
                  </span>
                </div>

                <div className="shipment-card-details">
                  <div>
                    <span className="shipment-detail-label">Araç</span>
                    <strong>{getVehicleName(shipment)}</strong>
                  </div>

                  <div>
                    <span className="shipment-detail-label">Personel</span>
                    <strong>{getPersonnelNames(shipment)}</strong>
                  </div>
                </div>

                <div className="shipment-card-actions">
                  <button
                    className="shipment-button shipment-button-secondary"
                    onClick={() => openAssignment(shipment)}
                    disabled={busy || shipment.status === "CANCELLED"}
                  >
                    Araç / Personel Ata
                  </button>

                  <label className="shipment-status-control">
                    <span>Durumu</span>
                    <select
                      value={shipment.status}
                      onChange={event =>
                        updateStatus(shipment, event.target.value)
                      }
                      disabled={busy}
                    >
                      {STATUS_OPTIONS.map(status => (
                        <option key={status.value} value={status.value}>
                          {status.label}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {showCreateModal && (
        <div
          className="shipment-modal-overlay"
          onMouseDown={event => {
            if (event.target === event.currentTarget) {
              setShowCreateModal(false);
            }
          }}
        >
          <div className="shipment-modal">
            <button
              className="shipment-modal-close"
              onClick={() => setShowCreateModal(false)}
            >
              ×
            </button>

            <h3>İstisnai Manuel Sevkiyat</h3>
            <p>Normal rota takvimi dışında gerekli olduğunda sevkiyat oluşturun.</p>

            <form onSubmit={createShipment}>
              <label>
                Rota
                <select
                  value={newShipment.route_id}
                  onChange={event =>
                    setNewShipment(current => ({
                      ...current,
                      route_id: event.target.value
                    }))
                  }
                  required
                >
                  <option value="">Rota seçin</option>
                  {routes.filter(route => route.active).map(route => (
                    <option key={route.id} value={route.id}>
                      {route.name}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Sevkiyat tarihi
                <input
                  type="date"
                  value={newShipment.shipment_date}
                  onChange={event =>
                    setNewShipment(current => ({
                      ...current,
                      shipment_date: event.target.value
                    }))
                  }
                  required
                />
              </label>

              <div className="shipment-modal-actions">
                <button
                  type="button"
                  className="shipment-button shipment-button-secondary"
                  onClick={() => setShowCreateModal(false)}
                >
                  Vazgeç
                </button>
                <button
                  type="submit"
                  className="shipment-button shipment-button-primary"
                  disabled={busy}
                >
                  {busy ? "Kaydediliyor..." : "Sevkiyat Oluştur"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedShipment && (
        <div
          className="shipment-modal-overlay"
          onMouseDown={event => {
            if (event.target === event.currentTarget) {
              setSelectedShipment(null);
            }
          }}
        >
          <div className="shipment-modal shipment-assignment-modal">
            <button
              className="shipment-modal-close"
              onClick={() => setSelectedShipment(null)}
            >
              ×
            </button>

            <span className="shipment-eyebrow">SEVKİYAT #{selectedShipment.id}</span>
            <h3>Araç ve Personel Atama</h3>
            <p>
              {selectedShipment.route_name} · {formatDate(selectedShipment.shipment_date)}
            </p>

            <div className="shipment-form-section">
              <label>
                Araç seçin
                <select
                  value={selectedVehicle}
                  onChange={event => setSelectedVehicle(event.target.value)}
                >
                  <option value="">Araç atama / atamayı kaldır</option>
                  {activeVehicles.map(vehicle => (
                    <option key={vehicle.id} value={vehicle.id}>
                      {vehicle.plate} {vehicle.brand || ""} {vehicle.model || ""}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="shipment-form-section">
              <div className="shipment-personnel-heading">
                <strong>Personel seçin</strong>
                <span>{selectedPersonnel.length} kişi seçildi</span>
              </div>

              {activePersonnel.length === 0 ? (
                <p className="shipment-no-personnel">
                  Aktif şoför veya dağıtıcı bulunamadı.
                </p>
              ) : (
                <div className="shipment-personnel-list">
                  {activePersonnel.map(person => (
                    <label
                      className="shipment-personnel-option"
                      key={person.id}
                    >
                      <input
                        type="checkbox"
                        checked={selectedPersonnel.includes(person.id)}
                        onChange={() => togglePersonnel(person.id)}
                      />

                      <span className="shipment-person-avatar">
                        {person.name?.charAt(0)?.toUpperCase() || "P"}
                      </span>

                      <span className="shipment-person-info">
                        <strong>{person.name}</strong>
                        <small>
                          {person.role === "DRIVER" ? "Şoför" : "Dağıtıcı"}
                        </small>
                      </span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            <div className="shipment-modal-actions">
              <button
                className="shipment-button shipment-button-secondary"
                onClick={() => setSelectedShipment(null)}
              >
                Vazgeç
              </button>

              <button
                className="shipment-button shipment-button-primary"
                onClick={saveAssignments}
                disabled={busy || selectedPersonnel.length === 0}
              >
                {busy ? "Kaydediliyor..." : "Atamaları Kaydet"}
              </button>
            </div>

            <small className="shipment-assignment-note">
              En az bir aktif personel seçilmelidir. Araç ataması isteğe bağlıdır.
            </small>
          </div>
        </div>
      )}
    </div>
  );
}