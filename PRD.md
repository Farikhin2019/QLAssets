# Product Requirements Document (PRD)
# Sistem Informasi Manajemen Aset Rumah Sakit
## Enterprise Asset Lifecycle Management + Inventory Management + Asset Utilization

**Document Status:** Draft v1.0  
**Tanggal:** 18 Agustus 2026  
**Product Type:** Enterprise Hospital Asset Management Platform  
**Target Platform:** Web Application + Mobile/PWA  
**Target Organization:** Rumah Sakit / Healthcare Organization

---

# 1. Executive Summary

Sistem Informasi Manajemen Aset Rumah Sakit adalah platform enterprise untuk mengelola seluruh siklus hidup aset dan persediaan rumah sakit secara terintegrasi, mulai dari perencanaan kebutuhan, pengadaan, penerimaan, registrasi, penyimpanan, distribusi, penggunaan, pemeliharaan, kalibrasi, perbaikan, mutasi, pemanfaatan, stock opname, depresiasi, hingga penghapusan aset.

Platform menggabungkan tiga domain utama:

1. **Asset Lifecycle Management**
2. **Inventory Management**
3. **Asset Utilization Management**

Sistem menjadi **single source of truth** untuk informasi aset, equipment, inventory, maintenance, calibration, complaint, repair, spare part, dan pemanfaatan aset.

Tujuan utama sistem:

- seluruh aset teridentifikasi;
- seluruh persediaan dapat dilacak;
- posisi dan kondisi aset diketahui;
- distribusi barang dapat ditelusuri;
- equipment memiliki histori teknis lengkap;
- maintenance dan calibration berjalan berdasarkan jadwal;
- complaint dapat ditindaklanjuti hingga repair/resolution;
- penggunaan aset dapat dioptimalkan;
- aset idle dapat diidentifikasi;
- persediaan kritis dapat diprediksi;
- seluruh transaksi memiliki audit trail;
- proses approval terdokumentasi;
- manajemen memperoleh informasi untuk pengambilan keputusan.

---

# 2. Product Vision

> **Membangun platform enterprise yang memberikan visibilitas penuh terhadap seluruh aset, persediaan, pergerakan, kondisi, maintenance, calibration, repair, complaint, pemanfaatan, dan lifecycle aset rumah sakit dalam satu sistem yang terintegrasi, terukur, dapat diaudit, dan mudah digunakan.**

---

# 3. Product Mission

Sistem harus mampu menjawab:

### Asset

- Berapa total aset rumah sakit?
- Di mana aset berada?
- Siapa penanggung jawabnya?
- Bagaimana kondisi aset?
- Berapa nilai aset?
- Aset mana yang sedang digunakan?
- Aset mana yang idle?
- Aset mana yang sedang maintenance?
- Aset mana yang hilang atau retired?

### Inventory

- Berapa stok saat ini?
- Barang apa yang hampir habis?
- Barang apa yang overstock?
- Barang apa yang akan expired?
- Dari supplier mana barang berasal?
- Batch mana yang digunakan?
- Unit mana yang menggunakan barang?
- Berapa konsumsi masing-masing unit?

### Technical Equipment

- Kapan equipment terakhir maintenance?
- Kapan equipment harus dikalibrasi?
- Apakah calibration masih valid?
- Berapa kali equipment rusak?
- Berapa downtime equipment?
- Berapa biaya maintenance dan repair?
- Spare part apa yang paling sering digunakan?
- Teknisi/vendor mana yang menangani equipment?

### Utilization

- Berapa tingkat utilisasi aset?
- Aset apa yang paling banyak digunakan?
- Aset mana yang idle?
- Aset mana yang dapat dipinjamkan/disewakan?
- Kontrak pemanfaatan mana yang akan berakhir?

---

# 4. Product Scope

```text
Asset & Inventory Management Platform
│
├── 1. Master Data Management
├── 2. Demand Planning
├── 3. Procurement & Receiving
├── 4. Inventory Management
├── 5. Warehouse & Distribution
├── 6. Stock Opname
├── 7. Fixed Asset Management
├── 8. Building Inventory
├── 9. Room Inventory
├── 10. Medical Equipment Inventory
├── 11. Spare Part Inventory
├── 12. Accessories
├── 13. Technician Database
├── 14. Supplier Database
├── 15. Asset Assignment
├── 16. Asset Transfer
├── 17. Asset Maintenance
├── 18. Asset Inspection
├── 19. Calibration
├── 20. Complaint Management
├── 21. Repair Management
├── 22. Depreciation
├── 23. Asset Utilization
├── 24. Rental & Loan Management
├── 25. BGS / SGB Management
├── 26. Asset Disposal
├── 27. QR / Barcode
├── 28. Approval Workflow
├── 29. Notification
├── 30. Dashboard & Analytics
├── 31. Reporting
├── 32. Audit Trail
└── 33. Integration
```

---

# 5. Product Objectives

## 5.1 Strategic Objectives

### O1 — Asset Visibility

100% aset terdaftar secara digital dan memiliki identitas unik.

### O2 — Inventory Accuracy

Meningkatkan akurasi stok antara sistem dan kondisi fisik.

### O3 — Technical Equipment Traceability

Seluruh riwayat maintenance, calibration, complaint, repair, spare part, technician, dan cost dapat ditelusuri.

### O4 — Asset Utilization

Meningkatkan pemanfaatan aset dan mengurangi aset idle.

### O5 — Operational Efficiency

Mengurangi proses manual dan penggunaan dokumen kertas.

### O6 — Governance

Menyediakan kontrol approval dan audit trail.

### O7 — Decision Support

Memberikan data real-time kepada manajemen.

---

# 6. Design Principles

## 6.1 Single Source of Truth

Data aset dan inventory tidak boleh tersebar dalam berbagai sistem tanpa master identity yang jelas.

## 6.2 Traceability First

Setiap perubahan penting harus dapat ditelusuri:

```text
Who
What
When
Where
Why
Before
After
```

## 6.3 Transaction Driven

Current state berasal dari transaksi yang tervalidasi.

## 6.4 Approval Driven

Transaksi kritis menggunakan workflow approval.

## 6.5 Mobile First for Field Operations

Operasi lapangan harus dapat dilakukan menggunakan smartphone/PWA.

## 6.6 Configuration over Hardcoding

Kategori, workflow, threshold, approval matrix, dan parameter operasional harus configurable.

## 6.7 Auditability

Tidak ada penghapusan transaksi penting secara hard delete.

---

# 7. User Personas

| Persona | Kebutuhan |
|---|---|
| Direksi | Executive dashboard |
| Manajemen | Monitoring & analytics |
| Pengelola Aset | Lifecycle management |
| Pengelola Inventory | Stock management |
| UPBJ/Pengadaan | Procurement |
| Kepala Gudang | Warehouse |
| Petugas Gudang | Receiving/distribution |
| Kepala Unit | Request & monitoring |
| Petugas Unit | Usage & stock opname |
| Teknisi | Maintenance/repair/calibration |
| Kepala Teknisi | Work order & technical monitoring |
| Finance | Asset value & depreciation |
| Auditor | Audit trail |
| IT Administrator | Configuration |
| Vendor | Procurement/utilization tertentu |

---

# 8. Organization Model

```text
Organization
│
├── Hospital
│   ├── Branch
│   ├── Building
│   ├── Floor
│   ├── Unit
│   ├── Sub Unit
│   ├── Warehouse
│   └── Depot
```

User memiliki access scope:

```text
User
 ↓
Role
 ↓
Permission
 ↓
Organization Scope
 ↓
Data Scope
```

Contoh:

```text
Petugas Gudang A
→ dapat melihat Gudang A
→ tidak dapat mengubah Gudang B
```

---

# 9. Master Data Management

Master data minimal:

- Organization
- Organization Unit
- Building
- Floor
- Room
- Location
- Item
- Item Category
- Item Type
- Unit of Measure
- UOM Conversion
- Supplier
- Manufacturer
- Vendor
- Warehouse
- Depot
- Asset Category
- Asset Class
- Equipment Category
- Equipment Model
- Asset Condition
- Asset Status
- Funding Source
- Budget
- Cost Center
- Employee
- Technician
- Technician Specialty
- Contract Type
- Maintenance Type
- Calibration Type
- Complaint Category
- Repair Category
- Spare Part Category

Master data harus configurable tanpa perubahan source code.

---

# 10. MODULE INVENTORY — GENERAL INVENTORY MANAGEMENT

## 10.1 Inventory Categories

Minimal mendukung:

- ATK
- Laboratorium
- Obat
- Alat Kebersihan
- Tabung Liquid
- Percetakan
- AMHP 2.6
- Material
- Benda POS
- Makanan dan Minuman
- Barang dan Jasa
- Radiologi
- Hemodialisa
- Darah
- BBM/Bahan Bakar
- Alat Listrik dan Elektronik
- Alat Sanitasi

Kategori harus dapat ditambahkan melalui master data.

## 10.2 Inventory Item

```text
Item
├── Item ID
├── SKU
├── Name
├── Category
├── Subcategory
├── Brand
├── Manufacturer
├── Default UOM
├── Purchase UOM
├── Issue UOM
├── Conversion
├── Barcode
├── Track Batch?
├── Track Expiry?
├── Track Serial?
├── FIFO/FEFO
├── Minimum Stock
├── Maximum Stock
├── Reorder Point
├── Safety Stock
└── Status
```

---

# 11. Inventory Demand Planning

Unit mengajukan kebutuhan:

```text
Demand Request
│
├── Request Number
├── Requesting Unit
├── Period
├── Item
├── Quantity
├── Reason
└── Priority
```

Workflow:

```text
Draft
 ↓
Submitted
 ↓
Reviewed
 ↓
Approved
 ↓
Procurement Planning
```

---

# 12. Procurement & Receiving

## 12.1 Procurement

Sistem mendukung:

- Purchase Request
- Purchase Order
- Supplier
- Quotation
- Procurement Document
- Contract
- Receiving
- Invoice Reference

Flow:

```text
Demand Planning
 ↓
Purchase Request
 ↓
Approval
 ↓
Procurement
 ↓
Purchase Order
 ↓
Supplier
 ↓
Goods Receipt
```

## 12.2 Goods Receiving

Penerimaan barang mencatat:

- GR Number
- PO
- Supplier
- Invoice
- Delivery Note
- Receiving Date
- Item
- Quantity
- Batch
- Expiry
- Serial Number
- Unit Price
- Tax
- Warehouse
- Receiver
- Attachment

Barang belum boleh masuk available stock sebelum receiving selesai.

---

# 13. Inventory Batch, FIFO & FEFO

## 13.1 Batch

```text
Inventory Batch
├── Batch ID
├── Item
├── Batch Number
├── Manufacturing Date
├── Expiry Date
├── Quantity
├── Supplier
└── Receipt Transaction
```

## 13.2 Issue Strategy

Sistem mendukung:

```text
FIFO
FEFO
LIFO
Manual
```

Default:

```text
General Inventory → FIFO
Expiry-sensitive inventory → FEFO
```

Contoh:

```text
Batch A = 100
Batch B = 200

Issue = 120

Batch A → 100
Batch B → 20
```

---

# 14. Inventory Transaction Ledger

Semua perubahan stok dicatat sebagai transaksi.

Jenis:

```text
RECEIPT
TRANSFER
ISSUE
CONSUMPTION
RETURN
ADJUSTMENT
STOCK_OPNAME
DAMAGE
EXPIRED
DISPOSAL
OPENING_BALANCE
```

Struktur konseptual:

```text
Inventory Transaction
├── Transaction ID
├── Item
├── Batch
├── Source Location
├── Destination Location
├── Quantity
├── Transaction Type
├── Reference
├── User
├── Timestamp
└── Approval
```

`stock_balance` dapat digunakan sebagai current balance untuk performa, tetapi ledger tetap menjadi sumber audit.

---

# 15. Warehouse & Distribution

Struktur:

```text
Central Warehouse
      │
      ├── Depot A
      ├── Depot B
      ├── Depot C
      └── Unit Warehouse
```

Fitur:

- Receiving
- Put Away
- Picking
- Packing
- Distribution
- Transfer
- Return
- Stock opname

Distribution flow:

```text
Unit Request
 ↓
Approval
 ↓
Warehouse Picking
 ↓
FIFO/FEFO Allocation
 ↓
Issue
 ↓
Delivery
 ↓
Unit Receipt
```

---

# 16. Inventory Consumption

Unit dapat mencatat:

```text
Consumption
├── Item
├── Batch
├── Quantity
├── Unit
├── Date
├── User
├── Reason
└── Reference
```

---

# 17. Stock Opname

Mendukung:

- full stock opname
- cycle counting
- location-based counting
- category-based counting
- blind counting
- QR/barcode scanning

Flow:

```text
Create Session
 ↓
Freeze / Snapshot
 ↓
Physical Counting
 ↓
System Comparison
 ↓
Variance
 ↓
Verification
 ↓
Approval
 ↓
Adjustment
```

Tidak boleh ada adjustment tanpa reason.

---

# 18. Inventory Alerts

Alert engine:

```text
LOW_STOCK
OUT_OF_STOCK
OVER_STOCK
EXPIRING
EXPIRED
NEGATIVE_STOCK
SLOW_MOVING
NO_MOVEMENT
STOCK_VARIANCE
```

Threshold configurable per item/unit.

---

# 19. MODULE INVENTORY — TECHNICAL ASSET & EQUIPMENT

Modul inventory technical asset mengelola:

1. Building Inventory
2. Room Inventory
3. Medical Equipment Inventory
4. Spare Part Inventory
5. Accessories
6. Technician Database
7. Supplier Database
8. Track Record
9. Depreciation
10. Equipment Image

---

# 20. Building Inventory

Digunakan untuk mendata seluruh bangunan rumah sakit.

### Data

- Building ID
- Building Code
- Building Name
- Building Type
- Address
- Floor Count
- Area
- Year Built
- Acquisition Date
- Acquisition Value
- Current Value
- Depreciation Method
- Building Condition
- Status
- Responsible Unit
- PIC
- Description
- Documents
- Images

### Status

```text
PLANNED
ACTIVE
UNDER_RENOVATION
INACTIVE
RETIRED
DEMOLISHED
```

---

# 21. Room Inventory

Digunakan untuk mendata seluruh ruangan.

### Data

- Room ID
- Room Code
- Room Name
- Building
- Floor
- Room Type
- Department/Unit
- Area
- Capacity
- Room Condition
- PIC
- Status
- Description
- Images

Contoh Room Type:

```text
ICU
NICU
Operating Room
Radiology
Laboratory
Polyclinic
Inpatient Room
Emergency Room
Pharmacy
Office
Warehouse
Utility Room
Other
```

Relasi:

```text
Building
   ↓
Floor
   ↓
Room
   ↓
Equipment
```

---

# 22. Medical Equipment Inventory

Medical Equipment merupakan entity utama.

### Data Equipment

```text
Equipment
├── Equipment ID
├── Asset ID
├── Equipment Code
├── Equipment Name
├── Category
├── Subcategory
├── Brand
├── Model
├── Serial Number
├── Manufacturer
├── Production Year
├── Acquisition Date
├── Acquisition Cost
├── Supplier
├── Warranty
├── Location
├── Room
├── Unit
├── PIC
├── Condition
├── Operational Status
├── Risk Level
├── Calibration Required
├── Maintenance Required
└── Lifecycle Status
```

### Equipment Category

Contoh:

- Diagnostic Equipment
- Therapeutic Equipment
- Monitoring Equipment
- Laboratory Equipment
- Surgical Equipment
- Dental Equipment
- Imaging Equipment
- Life Support Equipment
- Patient Care Equipment
- Other Medical Equipment

---

# 23. Equipment Classification

### Criticality

```text
CRITICAL
HIGH
MEDIUM
LOW
```

### Risk Level

```text
HIGH
MEDIUM
LOW
```

### Maintenance Type

```text
PREVENTIVE
CORRECTIVE
PREDICTIVE
```

### Calibration Requirement

```text
REQUIRED
NOT_REQUIRED
CONDITIONAL
```

Classification digunakan oleh Maintenance dan Calibration engine.

---

# 24. Spare Part Inventory

Spare Part merupakan inventory khusus untuk maintenance dan repair.

### Data

- Spare Part ID
- Part Number
- Part Name
- Category
- Manufacturer
- Brand
- Compatible Equipment
- Unit
- Minimum Stock
- Maximum Stock
- Reorder Point
- Stock
- Supplier
- Unit Price
- Warranty
- Status

Relasi:

```text
Equipment
    │
    ├── Spare Part A
    ├── Spare Part B
    └── Spare Part C
```

Spare part memiliki inventory transaction sendiri agar penggunaan spare part dapat dikaitkan dengan work order/repair.

---

# 25. Accessories Inventory

Accessories digunakan untuk mencatat perlengkapan yang melekat atau digunakan bersama equipment.

Contoh:

- ECG cable
- Sensor
- Probe
- Foot switch
- Power adapter
- Battery
- Patient cable
- Monitor arm
- Trolley
- Keyboard
- Mouse
- Other accessories

### Data

```text
Accessory
├── Accessory ID
├── Name
├── Category
├── Serial Number
├── Asset ID
├── Parent Equipment
├── Location
├── Condition
├── Quantity
└── Status
```

Relasi:

```text
Parent Equipment
      │
      ├── Accessory
      ├── Accessory
      └── Accessory
```

---

# 26. Technician Database

### Data Technician

- Technician ID
- Employee Number
- Name
- Department
- Specialty
- Certification
- Certification Number
- Certification Expiry
- Phone
- Email
- Employment Status
- Internal/External
- Vendor
- Active Status

### Specialty

```text
Biomedical Engineer
Electrical
Mechanical
Radiology Equipment
Laboratory Equipment
HVAC
IT/Network
General Maintenance
```

Technician dapat berupa:

```text
Internal Technician
External Technician
Vendor Technician
```

---

# 27. Supplier Database

Supplier digunakan oleh:

- Procurement
- Equipment
- Spare Part
- Maintenance
- Calibration
- Repair

### Data Supplier

- Supplier ID
- Supplier Code
- Company Name
- Supplier Type
- Address
- Contact Person
- Phone
- Email
- NPWP
- Bank Account
- Product Category
- Service Category
- Contract
- SLA
- Warranty Support
- Status

---

# 28. Equipment Track Record

Setiap equipment memiliki **unified technical history**:

```text
Equipment
    │
    ├── Calibration Record
    ├── Maintenance Record
    ├── Repair Record
    ├── Complaint Record
    ├── Inspection Record
    ├── Spare Part Usage
    ├── Technician History
    ├── Cost History
    └── Condition History
```

Halaman equipment menyediakan **Equipment Timeline**.

Contoh:

```text
18 Aug 2026
Maintenance Completed

10 Aug 2026
Calibration Completed

02 Aug 2026
Repair Completed

20 Jul 2026
Complaint Created

01 Jul 2026
Preventive Maintenance
```

---

# 29. Calibration Record

Data:

- Calibration ID
- Equipment
- Calibration Date
- Calibration Due Date
- Calibration Provider
- Technician
- Certificate Number
- Result
- Standard
- Calibration Method
- Certificate
- Cost
- Notes

Status:

```text
VALID
DUE_SOON
EXPIRED
FAILED
NOT_REQUIRED
```

---

# 30. Maintenance Record

Data:

- Maintenance ID
- Equipment
- Maintenance Type
- Schedule
- Work Order
- Technician
- Start Date
- Completion Date
- Findings
- Action
- Spare Parts
- Cost
- Result
- Attachment
- Status

---

# 31. Repair Record

Data:

- Repair ID
- Equipment
- Complaint Reference
- Repair Type
- Problem
- Root Cause
- Action
- Technician
- Vendor
- Spare Part
- Cost
- Start Date
- Completion Date
- Downtime
- Result
- Warranty
- Attachment

---

# 32. Depreciation

Depreciation menjadi bagian dari Asset Financial Information.

### Data

- Acquisition Value
- Acquisition Date
- Depreciation Method
- Useful Life
- Residual Value
- Depreciation Start Date
- Accumulated Depreciation
- Current Book Value
- Depreciation Status

Contoh:

```text
Acquisition Value        : Rp 500.000.000
Useful Life              : 10 Tahun
Accumulated Depreciation : Rp 150.000.000
Book Value               : Rp 350.000.000
```

Sistem harus mendukung configurable depreciation method.

---

# 33. Equipment Image

Equipment dapat memiliki multiple images.

Kategori:

```text
FRONT
BACK
SIDE
NAMEPLATE
SERIAL_NUMBER
INSTALLATION
DAMAGE
BEFORE_MAINTENANCE
AFTER_MAINTENANCE
OTHER
```

Metadata:

- Image ID
- Equipment ID
- File
- Type
- Caption
- Uploaded By
- Uploaded At

---

# 34. MODULE MAINTENANCE

Maintenance Module mengelola seluruh aktivitas preventive dan corrective maintenance.

```text
Maintenance
├── Schedule
├── Work Order
├── Maintenance Form
├── Execution
├── Spare Part
├── Technician
├── Cost
├── Result
└── Report
```

---

# 35. Maintenance Schedule Data Entry

User dapat membuat jadwal maintenance.

### Data

- Equipment
- Maintenance Type
- Frequency
- Start Date
- Next Maintenance
- Technician
- Vendor
- Checklist Template
- SLA
- Priority
- Reminder

Frequency:

```text
Daily
Weekly
Monthly
Quarterly
Semi Annual
Annual
Custom
```

---

# 36. Maintenance Form / Work Sheet

Sistem menyediakan form builder untuk membuat **Lembar Kerja Pemeliharaan**.

Template dapat dikonfigurasi berdasarkan jenis equipment.

Contoh:

```text
Maintenance Form
────────────────────
Equipment Information

□ Visual Inspection
□ Power Test
□ Electrical Safety
□ Mechanical Check
□ Functional Test
□ Cleaning
□ Lubrication
□ Calibration Check

Finding:
__________________

Action:
__________________

Technician:
__________________

Signature:
__________________
```

Form builder harus mendukung:

- text
- number
- checkbox
- radio
- select
- date
- measurement
- photo
- signature
- attachment
- instruction
- pass/fail

---

# 37. Generated Maintenance Form

Flow:

```text
Schedule
   ↓
Generate Work Order
   ↓
Generate Maintenance Form
   ↓
Technician Execution
   ↓
Submit
   ↓
Verification
   ↓
Close
```

Maintenance form dapat dihasilkan menjadi:

- PDF
- Printable form
- Digital form

---

# 38. Maintenance Report

Report:

- Maintenance completed
- Overdue maintenance
- Upcoming maintenance
- Maintenance by equipment
- Maintenance by technician
- Maintenance by vendor
- Maintenance cost
- Spare part consumption
- Equipment downtime
- Maintenance frequency

---

# 39. MODULE CALIBRATION

Calibration adalah modul khusus untuk equipment yang membutuhkan pengujian dan validasi berkala.

```text
Calibration
├── Schedule
├── Execution
├── Report
├── Certificate
└── Reminder
```

---

# 40. Calibration Schedule Data Entry

Data:

- Equipment
- Calibration Type
- Frequency
- Last Calibration
- Next Calibration
- Calibration Provider
- Technician
- Standard
- Reminder Period

---

# 41. Calibration Report Data Entry

Data:

- Calibration ID
- Equipment
- Calibration Date
- Provider
- Certificate Number
- Test Parameter
- Standard
- Result
- Pass/Fail
- Valid Until
- Technician
- Attachment

---

# 42. Calibration Report

Report:

- Calibration status
- Calibration history
- Passed equipment
- Failed equipment
- Expired calibration
- Upcoming calibration
- Calibration by vendor
- Calibration cost

---

# 43. Calibration Reminder

Reminder otomatis:

```text
90 Days
60 Days
30 Days
14 Days
7 Days
Expired
```

Configuration dapat diubah.

Contoh:

```text
Calibration Reminder — 30 Days

Equipment:
Patient Monitor PM-001

Calibration Due:
18 September 2026

Status:
DUE SOON
```

---

# 44. MODULE COMPLAINT

Complaint menjadi pintu masuk untuk masalah equipment.

```text
Complaint
   ↓
Assessment
   ↓
Classification
   ↓
Maintenance / Repair
   ↓
Resolution
   ↓
Verification
   ↓
Close
```

---

# 45. Complaint Data Entry

Data:

- Complaint ID
- Reporter
- Unit
- Equipment
- Date
- Problem
- Description
- Severity
- Priority
- Attachment
- Status

Priority:

```text
CRITICAL
HIGH
MEDIUM
LOW
```

Status:

```text
OPEN
ACKNOWLEDGED
IN_PROGRESS
WAITING_PART
WAITING_VENDOR
RESOLVED
VERIFIED
CLOSED
```

---

# 46. Complaint Report

Report:

- Complaint by equipment
- Complaint by unit
- Complaint by category
- Complaint frequency
- Response time
- Resolution time
- Repeated complaints
- Open complaints
- SLA breach

---

# 47. MODULE REPAIR

Repair dapat berasal dari:

```text
Complaint
Scheduled Maintenance
Inspection
Manual Request
```

---

# 48. Repair Data Entry

Data:

- Repair ID
- Equipment
- Complaint
- Problem
- Diagnosis
- Root Cause
- Action
- Technician
- Vendor
- Spare Part
- Cost
- Downtime
- Start Date
- Completion Date
- Result
- Warranty
- Attachment

---

# 49. Repair Workflow

```text
Repair Request
       ↓
Assessment
       ↓
Diagnosis
       ↓
Repair Approval
       ↓
Repair Execution
       ↓
Testing
       ↓
User Verification
       ↓
Close
```

---

# 50. Repair Report

Report:

- Repair history
- Repair cost
- Repair frequency
- Repair by technician
- Repair by vendor
- Downtime
- Repeat repair
- Equipment failure rate
- Spare part usage

---

# 51. Asset Inspection

Inspection mencatat:

- kondisi fisik
- fungsi
- kelengkapan
- keamanan
- lokasi
- foto
- catatan
- rekomendasi

Inspection dapat dijadwalkan:

```text
Monthly
Quarterly
Semi Annual
Annual
Custom
```

Inspection dapat menghasilkan:

```text
No Action
Maintenance
Calibration
Repair
Replacement
Retirement
```

---

# 52. Fixed Asset Management

Jenis:

- Tanah
- Gedung/Bangunan
- Mesin dan Peralatan
- Ruangan
- Inventaris Ruangan
- Jaringan Irigasi
- Aset Tetap Lain

Sistem harus memungkinkan kategori tambahan.

---

# 53. Asset Identity

Setiap aset mempunyai:

```text
Asset ID
Asset Number
Barcode
QR Code
Serial Number
```

Contoh:

```text
AST-RS-2026-000012
```

Asset ID bersifat immutable.

---

# 54. Asset Master

### General

- Asset ID
- Asset Name
- Category
- Class
- Brand
- Model
- Serial Number
- Manufacturer

### Acquisition

- Acquisition Date
- Acquisition Cost
- Supplier
- PO
- Invoice
- Funding Source
- Budget
- Project

### Location

- Building
- Floor
- Room
- Unit
- Cost Center

### Ownership

- Owner
- Custodian
- PIC

### Condition

- Condition
- Status
- Last Inspection

---

# 55. Asset Lifecycle

```text
PLANNED
 ↓
REQUESTED
 ↓
PROCURED
 ↓
RECEIVED
 ↓
REGISTERED
 ↓
ASSIGNED
 ↓
IN_USE
 ↓
MAINTENANCE
 ↓
TRANSFERRED
 ↓
RETIRED
 ↓
DISPOSED
```

Untuk medical equipment lifecycle lebih detail:

```text
PLANNED
   ↓
PROCURED
   ↓
RECEIVED
   ↓
INSTALLED
   ↓
REGISTERED
   ↓
COMMISSIONED
   ↓
IN_SERVICE
   │
   ├───────────────┐
   │               │
   ▼               ▼
MAINTENANCE     CALIBRATION
   │               │
   └───────┬───────┘
           ▼
        IN_SERVICE
           │
           ▼
        COMPLAINT
           │
           ▼
          REPAIR
           │
           ▼
        TESTING
           │
           ▼
        IN_SERVICE
           │
           ▼
         RETIRED
           │
           ▼
        DISPOSED
```

---

# 56. Asset Assignment

Aset dapat diberikan kepada:

- Unit
- Ruangan
- Pegawai
- Department
- Project

Assignment history harus tersimpan.

---

# 57. Asset Transfer

Flow:

```text
Source
 ↓
Transfer Request
 ↓
Approval
 ↓
Transfer Order
 ↓
Handover
 ↓
Destination
```

Dokumen serah terima dapat dilampirkan.

---

# 58. QR / Barcode

QR berisi identifier asset.

Scan dapat menampilkan:

- Asset name
- Asset ID
- Location
- Condition
- Status
- PIC

Data sensitif dibatasi berdasarkan authorization.

QR dapat digunakan untuk:

- Asset lookup
- Maintenance
- Inspection
- Stock opname
- Transfer
- Verification

---

# 59. Asset Utilization Management

Tujuannya memastikan aset tidak hanya tercatat tetapi benar-benar dimanfaatkan secara optimal.

Jenis:

1. Internal Usage
2. Rental
3. Loan / Pinjam Pakai
4. Bangun Guna Serah
5. Serah Guna Bangun

---

# 60. Asset Rental

```text
Rental
├── Asset
├── Tenant
├── Contract
├── Start Date
├── End Date
├── Rate
├── Billing
├── Deposit
├── Status
└── Documents
```

Alert:

```text
Contract Expiring
Payment Due
Contract Expired
```

---

# 61. Asset Loan

Flow:

```text
Loan Request
 ↓
Approval
 ↓
Asset Allocation
 ↓
Handover
 ↓
Usage
 ↓
Return
 ↓
Inspection
 ↓
Close
```

Return inspection mencatat perubahan kondisi.

---

# 62. BGS / SGB

Sistem menyimpan:

- Agreement
- Partner
- Asset
- Land/building
- Contract period
- Value
- Obligations
- Revenue
- Documents
- Renewal
- Expiration

---

# 63. Asset Utilization Analytics

Metric:

```text
Utilization Rate
Idle Rate
Availability Rate
Downtime
Usage Frequency
Maintenance Frequency
Cost per Utilization
Revenue per Asset
ROI
```

Contoh:

```text
CT Scan
Utilization     87%
Downtime         5%
Maintenance      8%
```

---

# 64. Idle Asset Management

Sistem mendeteksi:

```text
ACTIVE
LOW_USAGE
IDLE
UNUSED
```

Contoh:

> Mesin X tidak digunakan selama 90 hari.

Recommendation:

```text
Review
Transfer
Loan
Rental
Retire
```

---

# 65. Equipment 360°

Ini merupakan fitur utama enterprise system.

Ketika user membuka satu equipment:

```text
┌──────────────────────────────────────────────┐
│ EQUIPMENT 360°                               │
├──────────────────────────────────────────────┤
│ Equipment Profile                            │
│ Location                                     │
│ Condition                                    │
│ Depreciation                                 │
├──────────────────────────────────────────────┤
│ Lifecycle                                    │
│ Procurement                                  │
│      ↓                                       │
│ Installation                                 │
│      ↓                                       │
│ Maintenance                                  │
│      ↓                                       │
│ Calibration                                  │
│      ↓                                       │
│ Complaint                                    │
│      ↓                                       │
│ Repair                                       │
├──────────────────────────────────────────────┤
│ Maintenance History                          │
│ Calibration History                          │
│ Repair History                               │
│ Complaint History                             │
│ Spare Part History                           │
│ Cost History                                 │
│ Image Gallery                                │
│ Documents                                    │
└──────────────────────────────────────────────┘
```

---

# 66. Unified Technical Track Record

Equipment memiliki satu timeline terpadu.

```text
Equipment
│
├── Lifecycle History
├── Maintenance History
├── Calibration History
├── Complaint History
├── Repair History
├── Inspection History
├── Spare Part Usage
├── Technician History
├── Supplier/Vendor History
├── Cost History
├── Condition History
├── Image History
└── Document History
```

Complaint dapat menjadi trigger menuju maintenance atau repair:

```text
Complaint
    │
    ├── Assessment
    │
    ├── Maintenance Work Order
    │
    └── Repair Work Order
```

---

# 67. MODULE REPORT & ANALYTICS

Report Module menjadi centralized reporting layer.

## 67.1 Inventory Reports

- Building Inventory
- Room Inventory
- Medical Equipment Inventory
- Spare Part Inventory
- Accessories Inventory
- Supplier List
- Technician List
- Stock Card
- Stock Position
- Stock Movement
- Inventory Valuation
- Consumption
- Purchase
- Receiving
- Distribution
- Stock Opname
- Variance
- Expiry

## 67.2 Asset Reports

- Asset Register
- Asset by Unit
- Asset by Location
- Asset by Condition
- Asset by Status
- Asset Mutation
- Asset Assignment
- Asset Maintenance
- Asset Inspection
- Asset Disposal
- Depreciation

## 67.3 Maintenance Reports

- Maintenance Schedule
- Maintenance History
- Maintenance Completion
- Maintenance Overdue
- Maintenance Cost
- Maintenance by Equipment
- Maintenance by Technician
- Maintenance by Vendor
- Spare Part Consumption
- Equipment Downtime

## 67.4 Calibration Reports

- Calibration Schedule
- Calibration History
- Calibration Expired
- Calibration Due
- Calibration Result
- Calibration by Vendor
- Calibration Cost

## 67.5 Complaint Reports

- Complaint List
- Complaint by Equipment
- Complaint by Unit
- Complaint by Category
- Complaint SLA
- Complaint Frequency
- Open Complaint
- Repeated Complaint

## 67.6 Repair Reports

- Repair History
- Repair Cost
- Repair Frequency
- Repair by Technician
- Repair by Vendor
- Equipment Downtime
- Repeat Failure
- Spare Part Usage

## 67.7 Utilization Reports

- Asset Utilization
- Idle Asset
- Rental
- Loan
- BGS
- SGB
- Contract Expiration
- Revenue

---

# 68. Graphic Report / Dashboard

## 68.1 Equipment Dashboard

```text
┌───────────────────────────────────────────────┐
│ TOTAL EQUIPMENT        1,245                 │
│ ACTIVE                  1,102                │
│ MAINTENANCE                47                │
│ REPAIR                     31                │
│ CALIBRATION DUE            24                │
│ CALIBRATION EXPIRED         8                │
└───────────────────────────────────────────────┘
```

Visualisasi:

- Equipment by category
- Equipment by unit
- Equipment by condition
- Equipment by status
- Equipment by age
- Equipment by value

## 68.2 Maintenance Dashboard

Metric:

- Scheduled Maintenance
- Completed
- Overdue
- In Progress
- Failed
- Downtime
- Maintenance Cost

Grafik:

- Maintenance trend
- Maintenance by unit
- Maintenance by equipment
- Maintenance by technician
- Maintenance by vendor
- Cost trend

## 68.3 Calibration Dashboard

Metric:

- Total Equipment
- Valid Calibration
- Due Soon
- Expired
- Failed

Grafik:

- Calibration compliance
- Calibration trend
- Calibration by equipment category
- Calibration by vendor
- Calibration cost

## 68.4 Complaint Dashboard

Metric:

- Open Complaint
- Critical Complaint
- SLA Breach
- Resolved
- Average Response Time
- Average Resolution Time

Grafik:

- Complaint trend
- Complaint by unit
- Complaint by equipment
- Complaint by severity
- Complaint by category

## 68.5 Repair Dashboard

Metric:

- Open Repair
- Completed Repair
- Average Repair Time
- Total Downtime
- Repair Cost
- Repeat Failure

Grafik:

- Repair trend
- Repair by equipment
- Repair by unit
- Repair by technician
- Repair by vendor
- Repair cost

---

# 69. Approval Engine

Approval harus configurable.

Contoh Inventory Request:

```text
Inventory Request
       ↓
Head Unit
       ↓
Warehouse
       ↓
Manager
```

Asset Transfer:

```text
Request
 ↓
Origin Unit
 ↓
Asset Manager
 ↓
Destination Unit
 ↓
Handover
```

Repair:

```text
Repair Request
 ↓
Technical Assessment
 ↓
Approval
 ↓
Repair
```

Approval matrix dapat berdasarkan:

- organization
- transaction type
- value
- risk level
- asset category
- department
- user role

---

# 70. Notification Engine

Channel:

- In-app
- Email
- WhatsApp integration
- Push Notification

Event:

```text
LOW_STOCK
EXPIRING_ITEM
ASSET_TRANSFER_REQUEST
APPROVAL_PENDING
MAINTENANCE_DUE
MAINTENANCE_OVERDUE
CALIBRATION_DUE
CALIBRATION_EXPIRED
COMPLAINT_CREATED
COMPLAINT_SLA_BREACH
REPAIR_CREATED
REPAIR_OVERDUE
INSPECTION_DUE
CONTRACT_EXPIRING
ASSET_IDLE
STOCK_VARIANCE
```

---

# 71. Security

Minimum:

- Authentication
- RBAC
- Permission
- Organization scope
- Data scope
- Session management
- Password policy
- MFA-ready
- Audit trail
- Encryption in transit
- Encryption at rest
- Attachment access control
- API authentication
- Rate limiting

---

# 72. Audit Trail

Audit log harus immutable.

Data:

```text
Audit ID
Actor
Action
Entity
Entity ID
Timestamp
IP
Device
Before
After
Reason
Correlation ID
```

Contoh:

```text
UPDATE_ASSET
AST-RS-000012

Location:
ICU → Radiology

Actor:
asset.admin
```

Audit berlaku untuk:

- asset
- inventory
- maintenance
- calibration
- complaint
- repair
- transfer
- approval
- stock adjustment
- depreciation
- disposal
- configuration

---

# 73. Attachment Management

Dokumen dapat dilampirkan pada:

- PO
- Invoice
- Asset
- Equipment
- Contract
- Maintenance
- Calibration
- Complaint
- Repair
- Inspection
- Transfer
- Stock Opname
- Disposal

Metadata:

```text
File ID
File Name
MIME Type
Size
Storage Path
Checksum
Uploaded By
Uploaded At
```

---

# 74. API Architecture

RESTful API:

```text
/api/v1/assets
/api/v1/assets/{id}
/api/v1/assets/{id}/transfer
/api/v1/assets/{id}/maintenance
/api/v1/assets/{id}/inspection
/api/v1/assets/{id}/calibration
/api/v1/assets/{id}/complaints
/api/v1/assets/{id}/repairs

/api/v1/equipment
/api/v1/equipment/{id}
/api/v1/equipment/{id}/timeline

/api/v1/inventory/items
/api/v1/inventory/stock
/api/v1/inventory/transactions
/api/v1/inventory/requests
/api/v1/inventory/distributions
/api/v1/inventory/consumptions

/api/v1/procurement
/api/v1/warehouses
/api/v1/stock-opnames

/api/v1/maintenance
/api/v1/calibration
/api/v1/complaints
/api/v1/repairs

/api/v1/utilization
/api/v1/rentals
/api/v1/loans
/api/v1/contracts

/api/v1/reports
/api/v1/dashboard
```

---

# 75. Event Architecture

Sistem event-ready.

Contoh:

```text
asset.created
asset.updated
asset.assigned
asset.transferred
asset.inspected
asset.maintenance.started
asset.maintenance.completed
asset.calibration.completed
asset.calibration.expired
asset.complaint.created
asset.repair.started
asset.repair.completed
asset.retired
asset.disposed

inventory.received
inventory.transferred
inventory.issued
inventory.consumed
inventory.adjusted
inventory.stock_opname.completed

maintenance.due
maintenance.overdue

utilization.rental.created
utilization.loan.created
utilization.contract.expiring
```

Event:

```text
event_id
event_type
aggregate_type
aggregate_id
timestamp
actor
payload
correlation_id
```

---

# 76. Integration

Platform harus dipersiapkan untuk integrasi:

```text
SIMRS
 │
 ├── Finance
 ├── Accounting
 ├── Procurement
 ├── HR
 ├── EMR
 └── Inventory

External
 │
 ├── Supplier
 ├── Payment
 ├── Notification
 └── Government Reporting
```

Architecture:

```text
                 API Gateway
                      │
        ┌─────────────┼─────────────┐
        ▼             ▼             ▼
     SIMRS         Finance       Procurement
        │
        ▼
 Asset Management Platform
```

---

# 77. Database Architecture

## 77.1 Organization

```text
organizations
organization_units
users
roles
permissions
user_roles
role_permissions
```

## 77.2 Location

```text
buildings
floors
rooms
locations
warehouses
warehouse_locations
```

## 77.3 Inventory

```text
items
item_categories
item_uoms
item_uom_conversions
item_batches

inventory_requests
inventory_request_details

purchase_requests
purchase_request_details

purchase_orders
purchase_order_details

goods_receipts
goods_receipt_details

inventory_transactions
inventory_stock

stock_opnames
stock_opname_details
stock_adjustments
```

## 77.4 Asset

```text
assets
asset_categories
asset_classes
asset_assignments
asset_transfers
asset_lifecycle_histories
asset_condition_histories
asset_documents
asset_images
```

## 77.5 Equipment

```text
equipment
equipment_categories
equipment_models
equipment_manufacturers
equipment_accessories
```

## 77.6 Spare Part

```text
spare_parts
spare_part_categories
spare_part_stock
spare_part_transactions
equipment_spare_parts
```

## 77.7 Technician & Supplier

```text
technicians
technician_specialties
technician_certifications

suppliers
supplier_services
supplier_contracts
```

## 77.8 Maintenance

```text
maintenance_schedules
maintenance_templates
maintenance_template_items
maintenance_work_orders
maintenance_forms
maintenance_form_results
maintenance_spare_parts
```

## 77.9 Calibration

```text
calibration_schedules
calibration_records
calibration_parameters
calibration_certificates
```

## 77.10 Complaint

```text
complaints
complaint_categories
complaint_comments
complaint_attachments
```

## 77.11 Repair

```text
repairs
repair_diagnosis
repair_actions
repair_spare_parts
repair_attachments
```

## 77.12 Financial

```text
depreciation_schedules
depreciation_transactions
```

## 77.13 Utilization

```text
asset_utilizations
asset_rentals
asset_loans
asset_contracts
asset_bgs
asset_sgb
```

## 77.14 System

```text
approvals
approval_histories
notifications
attachments
audit_logs
events
```

---

# 78. Core Entity Relationship

```text
BUILDING
   │
   └── ROOM
          │
          └── EQUIPMENT
                 │
                 ├── ACCESSORY
                 ├── SPARE_PART
                 ├── MAINTENANCE
                 ├── CALIBRATION
                 ├── COMPLAINT
                 ├── REPAIR
                 ├── INSPECTION
                 ├── ASSIGNMENT
                 ├── TRANSFER
                 ├── IMAGE
                 ├── DOCUMENT
                 ├── DEPRECIATION
                 └── LIFECYCLE_HISTORY

TECHNICIAN
   │
   ├── MAINTENANCE
   ├── CALIBRATION
   └── REPAIR

SUPPLIER
   │
   ├── EQUIPMENT
   ├── SPARE_PART
   ├── MAINTENANCE
   ├── CALIBRATION
   └── REPAIR
```

---

# 79. Data Integrity Rules

### Inventory

Stock tidak boleh negatif kecuali explicitly configured.

### Asset

Satu asset tidak boleh memiliki multiple active locations.

### Assignment

Satu aset hanya mempunyai satu active custodian pada satu waktu.

### Transfer

```text
source != destination
```

### Batch

Barang batch-tracked harus memiliki batch.

### Expiry

Barang expiry-tracked harus memiliki expiry date.

### Equipment

Equipment yang membutuhkan calibration harus memiliki calibration schedule aktif.

### Maintenance

Equipment critical harus memiliki maintenance strategy.

### Complaint

Complaint yang berstatus resolved harus memiliki resolution.

### Repair

Repair yang closed harus memiliki result dan completion date.

---

# 80. Enterprise Non-Functional Requirements

## Performance

Target:

- API p95 < 500 ms untuk standard query
- Dashboard p95 < 2 detik
- QR lookup < 1 detik pada jaringan normal
- Support concurrent users sesuai infrastructure sizing

## Availability

Target:

```text
≥ 99.9%
```

untuk production deployment yang memenuhi infrastructure requirement.

## Scalability

Horizontal scaling:

```text
Load Balancer
      │
 ┌────┼────┐
 API  API  API
      │
      ▼
 Database
```

---

# 81. Reliability

Sistem harus mempunyai:

- database backup
- point-in-time recovery
- transaction consistency
- retry mechanism
- idempotency
- job queue
- health check
- monitoring
- centralized logging

---

# 82. Observability

Minimal:

```text
Application Metrics
Database Metrics
API Metrics
Error Tracking
Audit Logs
Business Metrics
```

Metric:

```text
API latency
Request rate
Error rate
Queue depth
Database connection
Inventory transaction rate
Stock adjustment rate
Maintenance completion rate
Calibration compliance
Complaint resolution rate
Repair downtime
```

---

# 83. Offline Mobile Capability

Untuk stock opname, inspection, maintenance, dan scanning:

```text
Online
 ↓
Download assigned task
 ↓
Offline operation
 ↓
Scan QR
 ↓
Input result
 ↓
Local queue
 ↓
Internet available
 ↓
Sync
```

Conflict resolution wajib tersedia.

---

# 84. QR Mobile Workflow

```text
SCAN QR
   ↓
Asset / Equipment Detail
   ↓
┌─────────────────┐
│ Inspect         │
│ Maintenance     │
│ Calibration     │
│ Complaint       │
│ Repair          │
│ Transfer        │
│ History         │
└─────────────────┘
```

Permission menentukan action yang tersedia.

---

# 85. Business Rules

### BR-001

Setiap asset harus memiliki unique Asset ID.

### BR-002

Asset ID tidak boleh berubah sepanjang lifecycle.

### BR-003

Setiap inventory movement harus menghasilkan transaction ledger.

### BR-004

Stock adjustment membutuhkan reason.

### BR-005

Stock adjustment di atas threshold membutuhkan approval.

### BR-006

Asset transfer membutuhkan approval sesuai approval matrix.

### BR-007

Asset disposal tidak dapat dilakukan tanpa approval.

### BR-008

Inventory transaction tidak boleh dihapus secara hard delete.

### BR-009

Asset lifecycle history immutable.

### BR-010

Semua transaksi kritis menghasilkan audit log.

### BR-011

Equipment yang memerlukan calibration harus memiliki calibration schedule.

### BR-012

Calibration yang expired menghasilkan notification.

### BR-013

Maintenance schedule overdue menghasilkan notification.

### BR-014

Complaint harus mempunyai SLA berdasarkan priority.

### BR-015

Repair harus dapat ditelusuri ke complaint atau sumber request.

### BR-016

Penggunaan spare part harus mengurangi stock spare part melalui inventory transaction.

### BR-017

Perubahan kondisi equipment harus tercatat dalam condition history.

### BR-018

Semua technical activity equipment harus muncul pada Equipment Timeline.

---

# 86. KPI

## Inventory KPI

```text
Inventory Accuracy
Stock Turnover
Inventory Days
Stockout Rate
Expiry Rate
Slow Moving Rate
Purchase Lead Time
Distribution Lead Time
```

## Asset KPI

```text
Asset Utilization
Asset Idle Rate
Asset Availability
Maintenance Cost
Downtime
Asset Lifecycle Cost
Asset Transfer Frequency
Asset Condition Index
```

## Maintenance KPI

```text
Preventive Maintenance Compliance
Corrective Maintenance Rate
Maintenance Overdue Rate
Mean Time To Repair (MTTR)
Mean Time Between Failures (MTBF)
Maintenance Cost per Equipment
Downtime
```

## Calibration KPI

```text
Calibration Compliance
Calibration Overdue Rate
Calibration Failure Rate
Calibration Cost
```

## Complaint KPI

```text
Complaint Response Time
Complaint Resolution Time
SLA Compliance
Repeat Complaint Rate
```

## Repair KPI

```text
Repair Completion Rate
Average Repair Time
Repair Cost
Repeat Failure Rate
Equipment Downtime
```

---

# 87. Asset Utilization KPI

```text
Utilization Rate =
Actual Usage Time / Available Time × 100%
```

```text
Idle Rate =
Idle Time / Available Time × 100%
```

```text
Availability =
Available Time / Total Scheduled Time × 100%
```

---

# 88. MVP Scope

## Phase 1 — Core Inventory & Asset

```text
Master Data
Inventory
Warehouse
Receiving
Distribution
Stock Opname
Building
Room
Medical Equipment
Spare Part
Accessories
Technician
Supplier
Asset Registration
Asset QR
Asset Assignment
Asset Transfer
Dashboard
RBAC
Audit Trail
```

## Phase 2 — Technical Operations

```text
Procurement
Demand Planning
Maintenance
Maintenance Form Builder
Maintenance Work Order
Inspection
Calibration
Calibration Reminder
Complaint
Repair
Equipment 360°
Notification
Advanced Reporting
Mobile/PWA
```

## Phase 3 — Asset Utilization & Finance

```text
Asset Utilization
Rental
Loan
BGS
SGB
Contract Management
Depreciation
Advanced Analytics
Idle Asset Detection
```

## Phase 4 — Enterprise Intelligence

```text
AI Demand Forecasting
AI Inventory Optimization
Predictive Maintenance
Asset Utilization Recommendation
Anomaly Detection
Automated Procurement Recommendation
AI Executive Assistant
```

---

# 89. Enterprise Intelligence

Tahap lanjutan dapat menggunakan historical data untuk:

### Demand Forecasting

Memprediksi kebutuhan inventory.

### Inventory Optimization

Merekomendasikan reorder quantity.

### Predictive Maintenance

Mendeteksi equipment yang berpotensi mengalami failure.

### Asset Utilization Recommendation

Merekomendasikan:

```text
Transfer
Loan
Rental
Retire
Replace
```

### Anomaly Detection

Mendeteksi:

- stock adjustment abnormal
- repair frequency abnormal
- repeated equipment failure
- unusual consumption
- unusual downtime

Contoh:

> “Ventilator ICU-004 mengalami 4 repair dalam 60 hari, 3,2× lebih tinggi dibanding equipment sejenis.”

---

# 90. Acceptance Criteria

Core system dianggap memenuhi requirement apabila:

- [ ] Semua asset mempunyai unique identity.
- [ ] Building dapat didaftarkan.
- [ ] Room dapat didaftarkan.
- [ ] Medical equipment dapat didaftarkan.
- [ ] Spare part dapat dikelola sebagai inventory.
- [ ] Accessories dapat dikaitkan dengan equipment.
- [ ] Technician database tersedia.
- [ ] Supplier database tersedia.
- [ ] Equipment mempunyai technical track record.
- [ ] Maintenance schedule tersedia.
- [ ] Maintenance form dapat dikonfigurasi.
- [ ] Maintenance form dapat digenerate.
- [ ] Maintenance report tersedia.
- [ ] Calibration schedule tersedia.
- [ ] Calibration report dapat dicatat.
- [ ] Calibration reminder berjalan.
- [ ] Complaint dapat dicatat.
- [ ] Complaint report tersedia.
- [ ] Repair dapat dicatat.
- [ ] Repair report tersedia.
- [ ] Depreciation dapat dihitung/dimonitor.
- [ ] Equipment image dapat dikelola.
- [ ] Semua inventory mempunyai stock ledger.
- [ ] Stock dapat ditelusuri berdasarkan batch.
- [ ] FIFO/FEFO berjalan sesuai konfigurasi.
- [ ] User dapat melakukan inventory request.
- [ ] Gudang dapat melakukan receiving.
- [ ] Gudang dapat melakukan distribution.
- [ ] Unit dapat mencatat consumption.
- [ ] Stock opname menghasilkan variance.
- [ ] Asset dapat dimutasi.
- [ ] Asset dapat di-scan melalui QR.
- [ ] Asset mempunyai lifecycle history.
- [ ] Asset dapat di-maintenance.
- [ ] Asset utilization dapat dimonitor.
- [ ] Approval workflow dapat dikonfigurasi.
- [ ] Audit trail tersedia.
- [ ] Dashboard management tersedia.
- [ ] Graphic report tersedia.
- [ ] Role dan permission berjalan.
- [ ] API tersedia untuk integrasi.
- [ ] Sistem siap dikembangkan menjadi multi-hospital/multi-branch.

---

# 91. Target Architecture

```text
                         USERS
                           │
             ┌─────────────┴─────────────┐
             │                           │
          WEB APP                    MOBILE/PWA
             │                           │
             └─────────────┬─────────────┘
                           │
                      API GATEWAY
                           │
                    APPLICATION API
                           │
       ┌───────────────────┼───────────────────┐
       │                   │                   │
       ▼                   ▼                   ▼
 Asset Service       Inventory Service   Technical Service
       │                   │                   │
       ├── Lifecycle       ├── Warehouse       ├── Maintenance
       ├── Transfer        ├── Stock           ├── Calibration
       ├── Inspection      ├── Procurement     ├── Complaint
       ├── Assignment      └── Distribution    ├── Repair
       └── Depreciation                       └── Equipment
                           │
                  ┌────────┴────────┐
                  ▼                 ▼
              PostgreSQL         Redis
                  │
                  ▼
              Object Storage
                  │
                  ▼
             Event / Queue
                  │
       ┌──────────┼──────────┐
       ▼          ▼          ▼
    SIMRS      Finance    Notification
```

---

# 92. Success Definition

Sistem berhasil apabila rumah sakit berpindah dari:

```text
Spreadsheet
Dokumen Manual
Stock Manual
Asset List Terpisah
Maintenance Manual
Calibration Manual
Complaint Manual
Repair Manual
Mutasi Manual
Audit Manual
```

menjadi:

```text
              SINGLE SOURCE OF TRUTH
                       │
        ┌──────────────┼──────────────┐
        ▼              ▼              ▼
    INVENTORY         ASSET       TECHNICAL OPS
        │              │              │
        │              │         ┌────┼────┐
        │              │         ▼    ▼    ▼
        │              │      Maint. Cal. Repair
        │              │         │    │    │
        └──────────────┼─────────┴────┴────┘
                       ▼
                 EQUIPMENT 360°
                       │
                       ▼
                 UTILIZATION
                       │
                       ▼
                 REAL-TIME DATA
                       │
                       ▼
                  ANALYTICS
                       │
                       ▼
               BETTER DECISION
```

---

# 93. Final Product Definition

**Sistem Informasi Manajemen Aset Rumah Sakit** didefinisikan sebagai:

> **Enterprise Asset Lifecycle Management, Inventory Management, Technical Equipment Management, dan Asset Utilization Platform untuk rumah sakit yang mengelola seluruh siklus hidup aset, inventory, medical equipment, spare part, maintenance, calibration, complaint, repair, depreciation, dan utilization dari planning → procurement → receiving → registration → storage → distribution → utilization → maintenance → calibration → repair → transfer → retirement/disposal, dengan real-time visibility, workflow approval, audit trail, QR/barcode, mobile operation, analytics, dan integrasi enterprise.**

Platform tidak boleh dibangun sebagai kumpulan modul yang terisolasi. **Equipment harus menjadi entity yang terhubung dengan seluruh histori teknisnya**, sehingga satu equipment dapat ditelusuri dari pengadaan hingga akhir lifecycle:

```text
Procurement
    ↓
Asset Registration
    ↓
Installation
    ↓
Assignment
    ↓
Maintenance
    ↓
Calibration
    ↓
Complaint
    ↓
Repair
    ↓
Maintenance
    ↓
Utilization
    ↓
Transfer
    ↓
Retirement
    ↓
Disposal
```

Dengan pendekatan ini, platform dapat berkembang dari **Sistem Informasi Manajemen Aset** menjadi **Enterprise Hospital Asset & Equipment Management Platform** yang terintegrasi dengan SIMRS, Finance/Accounting, Procurement, HR, Maintenance, dan sistem eksternal lainnya.
