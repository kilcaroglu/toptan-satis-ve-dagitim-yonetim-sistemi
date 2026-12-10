# KİLCAROĞLU – Toptan Satış ve Dağıtım Yönetim Sistemi

Toptan satış yapan işletmelerin ürün, müşteri, sipariş, stok, sevkiyat ve tahsilat süreçlerini tek bir platform üzerinden yönetmesini sağlayan web tabanlı bir yönetim sistemidir.

Sistem; yöneticilerin işletme süreçlerini yönetmesini, müşterilerin sipariş oluşturmasını ve personelin görev alanlarına ait işlemleri takip etmesini sağlar.

## Kullanılan Teknolojiler

- **Frontend:** React, Vite, JavaScript, CSS
- **Backend:** Node.js, Express.js
- **Veritabanı:** PostgreSQL
- **Kimlik Doğrulama:** JWT, bcryptjs

## Özellikler

- Kullanıcı girişi ve rol tabanlı yetkilendirme
- Ürün, kategori ve stok yönetimi
- Müşteri ve tedarikçi yönetimi
- Müşteri başvurularının takibi
- Sipariş oluşturma, düzenleme ve durum takibi
- Sipariş işlemlerine bağlı stok güncellemeleri
- İlçe bazlı teslimat rotalarının planlanması
- Sevkiyat ve personel atama işlemleri
- Araç ve dağıtım yönetimi
- Cari hesap ve tahsilat takibi

## Kullanıcı Rolleri

| Rol | Açıklama |
|---|---|
| Yönetici (ADMIN) | Ürün, müşteri, sipariş, stok ve işletme süreçlerini yönetir. |
| Müşteri (CUSTOMER) | Ürünleri görüntüler ve sipariş oluşturur. |
| Şoför (DRIVER) | Sevkiyat ve teslimat süreçlerinde görev alır. |
| Dağıtıcı (DISTRIBUTOR) | Dağıtım işlemlerinde görev alır. |
| Tahsildar (COLLECTOR) | Tahsilat süreçlerinde görev alır. |

## Proje Klasör Yapısı

```text
toptan-satis-ve-dagitim-yonetim-sistemi/
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── context/
│       ├── pages/
│       │   ├── AdminPages/
│       │   ├── CollectorPages/
│       │   ├── CustomerPages/
│       │   ├── LoginPages/
│       │   └── PersonnelPages/
│       └── services/
│
├── src/
│   ├── routes/
│   │   ├── admin-accounts.routes.js
│   │   ├── auth.routes.js
│   │   ├── categories.routes.js
│   │   ├── current-account.routes.js
│   │   ├── customers.routes.js
│   │   ├── distributor-orders.routes.js
│   │   ├── distributors.routes.js
│   │   ├── districts.routes.js
│   │   ├── membership-applications.routes.js
│   │   ├── my-orders.routes.js
│   │   ├── orders.routes.js
│   │   ├── products.routes.js
│   │   ├── purchases.routes.js
│   │   ├── routes.routes.js
│   │   ├── shipments.routes.js
│   │   └── vehicles.routes.js
│   │
│   ├── auth.js
│   ├── authMiddleware.js
│   ├── db.js
│   ├── password.js
│   └── server.js
│
├── package.json
├── package-lock.json
└── README.md
```

## Klasör ve Dosyaların Görevleri

### Frontend

React kullanılarak geliştirilen kullanıcı arayüzüdür.

- **public/**: Statik dosyaları içerir.
- **assets/**: Görsel ve diğer arayüz kaynaklarını barındırır.
- **context/**: Uygulama genelinde kullanılan Context yapılarını içerir.
- **pages/**: Kullanıcı arayüzü ekranlarını barındırır.
  - `AdminPages/`: Yönetici ekranları.
  - `CollectorPages/`: Tahsildar ekranları.
  - `CustomerPages/`: Müşteri ekranları.
  - `LoginPages/`: Giriş ekranları.
  - `PersonnelPages/`: Personel ekranları.
- **services/**: Backend API iletişimi için kullanılan servis dosyalarını içerir.

### Backend

Node.js ve Express.js ile geliştirilen sunucu tarafı uygulamasıdır.

**Temel dosyalar:**

| Dosya | Görevi |
|---|---|
| `server.js` | Backend sunucusunun başlatılması ve API rotalarının yapılandırılması. |
| `db.js` | PostgreSQL veritabanı bağlantısı. |
| `auth.js` | Kimlik doğrulama işlemleriyle ilgili yardımcı yapı. |
| `authMiddleware.js` | API isteklerinde kimlik doğrulama ve yetkilendirme kontrolleri. |
| `password.js` | Parola işlemleriyle ilgili yardımcı fonksiyonlar. |

**routes/**

Uygulamanın API uç noktalarını içeren klasördür. İşlevlerine göre ayrılmış dosyalar sayesinde backend işlemleri modüler şekilde düzenlenmiştir.

| Dosya | Sorumlu olduğu alan |
|---|---|
| `auth.routes.js` | Kullanıcı girişi ve kimlik doğrulama |
| `admin-accounts.routes.js` | Yönetici hesap işlemleri |
| `categories.routes.js` | Kategori yönetimi |
| `current-account.routes.js` | Cari hesap işlemleri |
| `customers.routes.js` | Müşteri yönetimi |
| `distributor-orders.routes.js` | Dağıtıcı sipariş işlemleri |
| `distributors.routes.js` | Dağıtıcı yönetimi |
| `districts.routes.js` | İlçe yönetimi |
| `membership-applications.routes.js` | Üyelik başvuruları |
| `my-orders.routes.js` | Kullanıcıya ait sipariş işlemleri |
| `orders.routes.js` | Sipariş yönetimi |
| `products.routes.js` | Ürün işlemleri |
| `purchases.routes.js` | Satın alma işlemleri |
| `routes.routes.js` | Teslimat rotalarının yönetimi |
| `shipments.routes.js` | Sevkiyat işlemleri |
| `vehicles.routes.js` | Araç yönetimi |

## Uygulamanın Çalışma Yapısı

Proje, frontend ve backend olmak üzere iki ana bölümden oluşmaktadır.

1. Kullanıcı, React arayüzü üzerinden sisteme giriş yapar ve rolüne uygun ekranlara erişir.
2. Kullanıcı işlemleri frontend tarafından backend API'lerine iletilir.
3. Express.js, gelen istekleri ilgili API rotasına yönlendirir.
4. Backend gerekli kontrolleri gerçekleştirerek PostgreSQL veritabanı ile iletişim kurar.
5. İşlem sonucu frontend'e iletilir ve kullanıcıya gösterilir.

## Kurulum

Projeyi bilgisayarınıza klonlayın:

```bash
git clone https://github.com/kilcaroglu/toptan-satis-ve-dagitim-yonetim-sistemi.git
cd toptan-satis-ve-dagitim-yonetim-sistemi
```

### Backend Kurulumu

Ana proje dizininde bağımlılıkları yükleyin:

```bash
npm install
```

Backend'i başlatın:

```bash
npm start
```

### Frontend Kurulumu

Yeni bir terminal açarak frontend klasörüne geçin:

```bash
cd frontend
npm install
npm run dev
```

> **Not:** Uygulamayı çalıştırmadan önce PostgreSQL veritabanının hazırlanması ve gerekli veritabanı bağlantı bilgilerinin yapılandırılması gerekir.

## Geliştirici

**Muhammed Mustafa KİLCAROĞLU**

GitHub: [@kilcaroglu](https://github.com/kilcaroglu)

**Proje Deposu:** [Toptan Satış ve Dağıtım Yönetim Sistemi](https://github.com/kilcaroglu/toptan-satis-ve-dagitim-yonetim-sistemi)

## Teknik Dokümantasyon

Projenin sistem mimarisi, kullanılan teknolojileri, modülleri,
dosya yapısı ve çalışma mantığı hakkında ayrıntılı bilgi için
[Teknik Dokümantasyon](TECHNICAL_DOCUMENTATION.md) dosyasını inceleyebilirsiniz.