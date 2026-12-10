# Teknik Dokümantasyon
## Toptan Satış ve Dağıtım Yönetim Sistemi

**Proje:** Toptan Satış ve Dağıtım Yönetim Sistemi  
**Geliştirici:** Mustafa Kilcaroğlu  
**GitHub:** https://github.com/kilcaroglu/toptan-satis-ve-dagitim-yonetim-sistemi

---

## 1. Proje Hakkında

Toptan Satış ve Dağıtım Yönetim Sistemi, toptan satış yapan işletmelerin ürün, stok, müşteri, sipariş, tedarikçi, sevkiyat ve tahsilat süreçlerini dijital ortamda yönetebilmesini amaçlayan web tabanlı bir uygulamadır.

Sistem, farklı kullanıcı rollerine göre ayrılmış arayüzler ve yetkilendirme mekanizması üzerinden çalışır. Yönetim personeli işletmenin genel operasyonlarını takip edebilirken müşteriler kendi sipariş süreçlerini, dağıtım personeli ise kendilerine ait operasyonel işlemleri gerçekleştirebilir.

## 2. Kullanılan Teknolojiler

### 2.1. Frontend

- **React:** Kullanıcı arayüzlerinin bileşen tabanlı olarak geliştirilmesinde kullanılmıştır.
- **Vite:** Frontend geliştirme ortamı ve uygulamanın derlenmesi için kullanılmıştır.
- **JavaScript:** İstemci tarafındaki uygulama mantığının geliştirilmesinde kullanılmıştır.
- **CSS:** Arayüzlerin görsel tasarımı ve düzenlenmesinde kullanılmıştır.

### 2.2. Backend

- **Node.js:** Sunucu tarafında JavaScript kodlarının çalıştırılmasını sağlar.
- **Express.js:** HTTP isteklerinin karşılanması ve API yönlendirmelerinin yönetilmesi için kullanılmıştır.
- **PostgreSQL:** Uygulamanın ilişkisel veritabanı yönetim sistemi olarak kullanılmıştır.
- **node-postgres (pg):** Node.js uygulaması ile PostgreSQL arasındaki veritabanı bağlantısını sağlar.
- **JSON Web Token (JWT):** Kullanıcı oturumlarının kimlik doğrulama amacıyla yönetilmesinde kullanılmıştır.
- **bcryptjs:** Kullanıcı parolalarının güvenli biçimde özetlenmesi için kullanılmıştır.

## 3. Sistem Mimarisi

Uygulama, frontend, backend ve veritabanı olmak üzere üç temel katmandan oluşmaktadır.

### 3.1. Frontend Katmanı

Frontend katmanı, kullanıcıların sistemle etkileşim kurduğu arayüzdür. React kullanılarak geliştirilmiştir.

Kullanıcı işlemleri ilgili sayfalar üzerinden gerçekleştirilir. Bu işlemler backend tarafındaki API uç noktalarına gönderilir. Backend tarafından döndürülen sonuçlar kullanıcı arayüzünde görüntülenir.

### 3.2. Backend Katmanı

Backend katmanı, istemciden gelen istekleri karşılar ve uygulamanın iş mantığını yürütür.

Express.js ile oluşturulan route dosyaları, farklı iş alanlarına ait işlemleri birbirinden ayırır. Kimlik doğrulama, yetkilendirme ve veritabanı işlemleri bu katmanda yürütülür.

### 3.3. Veritabanı Katmanı

PostgreSQL, uygulamanın kalıcı verilerinin saklanmasında kullanılır.

Backend, veritabanı bağlantısını `pg` paketi üzerinden gerçekleştirir. Ürün, müşteri, sipariş ve diğer işletme verileri ilgili veritabanı işlemleri aracılığıyla yönetilir.

### 3.4. Genel Veri Akışı

Sistemin temel çalışma akışı aşağıdaki gibidir:

1. Kullanıcı React arayüzü üzerinden bir işlem gerçekleştirir.
2. Frontend, ilgili API isteğini backend'e gönderir.
3. Backend, gerekli kimlik doğrulama ve yetkilendirme kontrollerini gerçekleştirir.
4. İstek doğrultusunda gerekli iş mantığı yürütülür.
5. Gerekli durumlarda PostgreSQL veritabanı üzerinde sorgulama veya veri güncelleme işlemi yapılır.
6. Backend, işlem sonucunu frontend'e yanıt olarak gönderir.
7. Frontend, dönen sonucu kullanıcıya gösterir.

## 4. Proje Dosya ve Klasör Yapısı

Proje, frontend ve backend kodlarının birbirinden ayrıldığı bir yapıda düzenlenmiştir.

### 4.1. Frontend Klasör Yapısı

`frontend/` klasörü, kullanıcı arayüzüne ait dosyaları içerir.

- `public/`: Uygulamada doğrudan kullanılan statik dosyaları içerir.
- `src/assets/`: Görseller ve diğer arayüz kaynak dosyalarını içerir.
- `src/context/`: React Context üzerinden uygulama genelinde paylaşılması gereken durumların yönetildiği alandır.
- `src/pages/`: Uygulamanın sayfa bileşenlerini içerir.
  - `AdminPages/`: Yönetici arayüzlerine ait sayfalar.
  - `CollectorPages/`: Tahsilat personeli arayüzlerine ait sayfalar.
  - `CustomerPages/`: Müşteri arayüzlerine ait sayfalar.
  - `LoginPages/`: Giriş ve kimlik doğrulama arayüzlerine ait sayfalar.
  - `PersonnelPages/`: Dağıtım ve diğer personel arayüzlerine ait sayfalar.
- `src/services/`: Backend API iletişimi ve servis işlemlerinin düzenlendiği alandır.

### 4.2. Backend Klasör Yapısı

Backend tarafındaki uygulama kodları `src/` klasörü altında yer alır.

#### Temel Dosyalar

| Dosya | Görevi |
|---|---|
| `server.js` | Express sunucusunun başlatılması ve uygulama yapılandırması. |
| `db.js` | PostgreSQL veritabanı bağlantısının yönetilmesi. |
| `auth.js` | Kimlik doğrulama ile ilişkili yardımcı işlemler. |
| `authMiddleware.js` | İsteklerde kimlik doğrulama ve rol kontrolü yapılması. |
| `password.js` | Parola işlemleri için yardımcı fonksiyonlar. |

#### Route Dosyaları

`src/routes/` klasörü, uygulamanın farklı iş alanlarına ait API yönlendirmelerini içerir.

| Dosya | Sorumlu Olduğu İş Alanı |
|---|---|
| `auth.routes.js` | Kullanıcı kimlik doğrulama işlemleri. |
| `admin-accounts.routes.js` | Yönetici hesaplarıyla ilgili işlemler. |
| `categories.routes.js` | Ürün kategorilerinin yönetimi. |
| `current-account.routes.js` | Cari hesap işlemleri. |
| `customers.routes.js` | Müşteri yönetimi. |
| `distributor-orders.routes.js` | Dağıtım personeliyle ilişkili sipariş işlemleri. |
| `distributors.routes.js` | Dağıtım personeli yönetimi. |
| `districts.routes.js` | İlçe bilgilerinin yönetimi. |
| `membership-applications.routes.js` | Üyelik başvurularının yönetimi. |
| `my-orders.routes.js` | Kullanıcının kendi siparişleriyle ilgili işlemler. |
| `orders.routes.js` | Genel sipariş yönetimi. |
| `products.routes.js` | Ürün yönetimi. |
| `purchases.routes.js` | Satın alma ve tedarik işlemleri. |
| `routes.routes.js` | Dağıtım rotalarının yönetimi. |
| `shipments.routes.js` | Sevkiyat işlemleri. |
| `vehicles.routes.js` | Araç ve filo yönetimi. |

## 5. Kullanıcı Rolleri ve Yetkilendirme

Uygulamada kullanıcıların erişebileceği işlemler rollerine göre ayrılmıştır.

### 5.1. Yönetici (ADMIN)

Yönetici, sistemin genel yönetiminden sorumludur.

Başlıca sorumlulukları:

- Ürün ve kategori yönetimi.
- Müşteri ve tedarikçi işlemleri.
- Siparişlerin yönetilmesi.
- Stok ve satın alma süreçlerinin takibi.
- Dağıtım rotalarının ve sevkiyatların yönetilmesi.
- Araç ve personel işlemleri.
- Cari hesap ve tahsilat süreçlerinin takibi.
- Üyelik başvurularının yönetilmesi.

### 5.2. Müşteri (CUSTOMER)

Müşteri, kendisine sunulan müşteri arayüzü üzerinden işlem yapar.

Başlıca işlemleri:

- Ürünleri görüntüleme.
- Sipariş oluşturma.
- Kendi siparişlerini takip etme.
- Sipariş durumlarını görüntüleme.
- Cari hesap bilgilerini takip etme.

### 5.3. Dağıtım Personeli (DISTRIBUTOR)

Dağıtım personeli, kendisine atanan dağıtım ve sipariş süreçleriyle ilgili işlemleri gerçekleştirir.

### 5.4. Şoför (DRIVER)

Şoför, sevkiyat ve teslimat süreçleriyle ilişkili operasyonel işlemleri yürütür.

### 5.5. Tahsilat Personeli (COLLECTOR)

Tahsilat personeli, müşteri ödemeleri ve tahsilat süreçleriyle ilgili işlemleri yürütür.

**Not:** Kullanıcı rollerine ait erişim kapsamları backend tarafındaki yetkilendirme kontrolleriyle desteklenir. Her rolün gerçekleştirebileceği işlemler ilgili API yönlendirmeleri ve arayüz bileşenleri üzerinden belirlenir.

## 6. Temel Sistem Modülleri

### 6.1. Ürün ve Kategori Yönetimi

Ürünlerin ve ürün kategorilerinin sistem üzerinde yönetilmesini sağlar. Ürün bilgilerinin düzenlenmesi ve kategorilerle ilişkilendirilmesi bu modül kapsamında gerçekleştirilir.

### 6.2. Müşteri Yönetimi

Müşteri kayıtlarının ve müşteri bilgilerinin yönetilmesini sağlar. Müşterilerin sipariş ve cari hesap süreçleriyle ilişkili bilgilerinin takip edilmesine imkân tanır.

### 6.3. Sipariş Yönetimi

Müşteriler tarafından oluşturulan siparişlerin yönetilmesini sağlar. Siparişlerin durumları belirli aşamalar üzerinden takip edilir.

Sipariş durumları arasında beklemede, onaylandı, hazırlanıyor ve iptal edildi gibi durumlar bulunmaktadır.

### 6.4. Tedarik ve Satın Alma Yönetimi

İşletmenin ürün tedarik süreçlerinin takip edilmesini sağlar. Tedarikçi ve satın alma işlemleri ilgili backend modülü üzerinden yönetilir.

### 6.5. Stok Yönetimi

Ürün stoklarının işletme süreçleriyle ilişkili biçimde takip edilmesini sağlar. Stok hareketlerinin sipariş ve satın alma süreçleriyle uyumlu yürütülmesi amaçlanır.

### 6.6. Dağıtım ve Rota Yönetimi

Dağıtım bölgeleri, ilçeler ve teslimat rotalarının yönetilmesini sağlar. Dağıtım planlamasının işletmenin teslimat süreçlerine uygun biçimde yürütülmesine yardımcı olur.

### 6.7. Sevkiyat ve Araç Yönetimi

Siparişlerin sevkiyat süreçlerinin ve işletmeye ait araç bilgilerinin yönetilmesini sağlar. Sevkiyat ve filo işlemleri ayrı backend modülleri üzerinden düzenlenmiştir.

### 6.8. Cari Hesap ve Tahsilat Yönetimi

Müşterilerin cari hesap hareketlerinin ve ödeme süreçlerinin takip edilmesini sağlar. Tahsilat işlemleri ilgili kullanıcı rolü ve yönetim arayüzleri üzerinden yürütülür.

## 7. Kimlik Doğrulama ve Güvenlik

Uygulamada kullanıcı kimlik doğrulama işlemleri JWT tabanlı bir yapı ile gerçekleştirilmektedir.

### 7.1. Kullanıcı Kimlik Doğrulama

Kullanıcı giriş yaptığında backend tarafında kimlik doğrulama işlemi gerçekleştirilir. Parola kontrolünde bcryptjs kullanılır. Başarılı kimlik doğrulama sonrasında JWT tabanlı oturum bilgisi oluşturulur.

### 7.2. Yetkilendirme

Kimlik doğrulama sonrasında kullanıcının rolüne göre erişim kontrolü uygulanır.

`authMiddleware.js` dosyası, korumalı API işlemlerinde kimlik doğrulama ve rol kontrolü için kullanılan middleware yapısını içerir.

Bu sayede kullanıcıların yetkileri dışında kalan işlemlere erişmesi engellenir.

### 7.3. Parola Güvenliği

Kullanıcı parolalarının doğrudan açık metin olarak saklanması yerine bcryptjs aracılığıyla güvenli biçimde özetlenmesi hedeflenmiştir.

### 7.4. Oturum Yönetimi

Frontend tarafında kullanıcı oturum bilgilerinin yönetilmesi ve API isteklerinde gerekli kimlik doğrulama bilgilerinin kullanılması sağlanır.

## 8. Backend API Yapısı

Backend, REST yaklaşımına uygun olarak Express route dosyaları üzerinden düzenlenmiştir.

Her route dosyası belirli bir iş alanına ait işlemleri yönetir. Böylece ürün, sipariş, müşteri, sevkiyat ve diğer modüllerin kodları birbirinden ayrılmış olur.

Bu yapı:

- Kodun modüler olmasını sağlar.
- İş alanlarının birbirinden ayrılmasına yardımcı olur.
- Bakım ve geliştirme süreçlerini kolaylaştırır.
- Yetkilendirme kontrollerinin ilgili işlemlere uygulanmasını sağlar.

API uç noktalarının kesin URL, HTTP metodu, parametre ve yanıt şemaları ilgili route dosyalarının incelenmesiyle belirlenmelidir.

## 9. Veritabanı Yönetimi

Uygulamanın veritabanı PostgreSQL üzerinde çalışmaktadır.

Backend tarafındaki `db.js` dosyası veritabanı bağlantısını yönetir. Uygulama, veritabanı işlemlerini `pg` paketi aracılığıyla gerçekleştirir.

Veritabanı katmanında aşağıdaki iş alanlarıyla ilişkili veriler yönetilmektedir:

- Kullanıcı ve hesap bilgileri.
- Ürün ve kategori bilgileri.
- Müşteri bilgileri.
- Sipariş kayıtları.
- Satın alma ve tedarik bilgileri.
- Dağıtım ve rota bilgileri.
- Sevkiyat ve araç bilgileri.
- Cari hesap ve tahsilat bilgileri.

**Not:** Bu bölüm iş alanlarını belirtmektedir. Gerçek tablo adları, sütunlar, birincil ve yabancı anahtar ilişkileri veritabanı şeması üzerinden ayrıca belgelenmelidir.

## 10. Kurulum ve Çalıştırma

Uygulamanın çalıştırılabilmesi için Node.js, npm ve PostgreSQL ortamının hazır olması gerekir.

### 10.1. Projenin İndirilmesi

```bash
git clone https://github.com/kilcaroglu/toptan-satis-ve-dagitim-yonetim-sistemi.git
cd toptan-satis-ve-dagitim-yonetim-sistemi
```

### 10.2. Backend Kurulumu

Projenin backend bağımlılıkları ana proje dizininde yüklenir.

```bash
npm install
```

Backend'in başlatılması için proje yapılandırmasında tanımlı başlatma komutu kullanılmalıdır.

### 10.3. Frontend Kurulumu

```bash
cd frontend
npm install
npm run dev
```

### 10.4. Veritabanı Bağlantısı

Uygulamanın PostgreSQL veritabanına erişebilmesi için bağlantı bilgilerinin backend yapılandırmasıyla uyumlu olması gerekir.

Veritabanı adı, kullanıcı adı, parola, sunucu adresi ve port gibi bağlantı bilgileri mevcut proje yapılandırmasına göre ayarlanmalıdır.

**Güvenlik uyarısı:** Gerçek veritabanı parolaları, JWT gizli anahtarları ve diğer hassas yapılandırma bilgileri GitHub deposunda paylaşılmamalıdır.

## 11. Geliştirilebilirlik ve Modüler Yapı

Proje, frontend ve backend katmanlarının ayrılması ve backend işlemlerinin route dosyalarına bölünmesi sayesinde modüler bir yapıya sahiptir.

Yeni bir işlev ekleneceği zaman ilgili frontend sayfası veya bileşeni ile backend route yapısı üzerinde geliştirme yapılabilir.

Bu yaklaşım, uygulamanın ilerleyen aşamalarda yeni modüllerle genişletilmesini ve mevcut işlevlerin bakımının yapılmasını kolaylaştırır.

## 12. Sonuç

Toptan Satış ve Dağıtım Yönetim Sistemi; React, Node.js, Express.js ve PostgreSQL teknolojileri kullanılarak geliştirilmiş, farklı kullanıcı rollerine sahip web tabanlı bir işletme yönetim uygulamasıdır.

Uygulama; ürün, müşteri, sipariş, tedarik, dağıtım, sevkiyat, araç, cari hesap ve tahsilat süreçlerini ortak bir sistem altında yönetmeyi amaçlamaktadır.

Frontend ve backend katmanlarının ayrılması, modüler API yapısı ve rol tabanlı erişim kontrolleri sayesinde sistemin yönetilebilir, sürdürülebilir ve geliştirilebilir olması hedeflenmiştir.