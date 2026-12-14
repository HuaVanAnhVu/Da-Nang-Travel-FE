/**
 * exportFile.js — Tiện ích xuất báo cáo Excel (.xls SpreadsheetML UTF-8), CSV (UTF-8 BOM) và GeoJSON
 * Dùng chung cho toàn bộ phân hệ Admin, Đối tác và Khách hàng.
 */

function escapeXml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');
}

function sanitizeSheetName(name) {
    const cleaned = String(name || 'BaoCao')
        .replace(/[\\/?*[\]:]/g, ' ')
        .trim()
        .slice(0, 31);
    return cleaned || 'BaoCao';
}

function taiXuongBlob(blob, tenFile) {
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', tenFile);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => window.URL.revokeObjectURL(url), 1000);
}

function buildWorksheetXml(tenSheet, tieuDeCot = [], cacDong = []) {
    const safeName = escapeXml(sanitizeSheetName(tenSheet));
    const headerRow = `<Row ss:Height="24">` +
        tieuDeCot.map((col) => `<Cell ss:StyleID="Header"><Data ss:Type="String">${escapeXml(col)}</Data></Cell>`).join('') +
        `</Row>`;

    const dataRows = cacDong.map((dong) => {
        const cells = (Array.isArray(dong) ? dong : []).map((cell) => {
            if (typeof cell === 'number' && Number.isFinite(cell)) {
                return `<Cell ss:StyleID="Cell"><Data ss:Type="Number">${cell}</Data></Cell>`;
            }
            return `<Cell ss:StyleID="Cell"><Data ss:Type="String">${escapeXml(cell)}</Data></Cell>`;
        }).join('');
        return `<Row>${cells}</Row>`;
    }).join('');

    const colsXml = tieuDeCot.map(() => `<Column ss:AutoFitWidth="1" ss:Width="155"/>`).join('');

    return `<Worksheet ss:Name="${safeName}"><Table>${colsXml}${headerRow}${dataRows}</Table></Worksheet>`;
}

/**
 * Xuất báo cáo Excel nhiều sheet (.xls chuẩn SpreadsheetML UTF-8, mở trực tiếp bằng Microsoft Excel).
 * @param {string} tenFile Tên file đầu ra (vd: ThongKe_DaNangSmartTrip.xls)
 * @param {Array<{tenSheet: string, tieuDeCot: string[], cacDong: Array<Array<any>>}>} danhSachSheet
 */
export function xuatBaoCaoExcelNhieuSheet(tenFile, danhSachSheet = []) {
    if (!Array.isArray(danhSachSheet) || danhSachSheet.length === 0) return false;
    const sheetsXml = danhSachSheet
        .map((s) => buildWorksheetXml(s.tenSheet, s.tieuDeCot || [], s.cacDong || []))
        .join('');

    const workbookXml = `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:o="urn:schemas-microsoft-com:office:office"
 xmlns:x="urn:schemas-microsoft-com:office:excel"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
 <Styles>
  <Style ss:ID="Header">
   <Font ss:Bold="1" ss:Color="#FFFFFF" ss:Size="11"/>
   <Interior ss:Color="#126782" ss:Pattern="Solid"/>
   <Alignment ss:Vertical="Center" ss:WrapText="1"/>
   <Borders>
    <Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#CBD5E1"/>
    <Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#CBD5E1"/>
   </Borders>
  </Style>
  <Style ss:ID="Cell">
   <Font ss:Size="10.5"/>
   <Alignment ss:Vertical="Center" ss:WrapText="1"/>
   <Borders>
    <Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2E8F0"/>
    <Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2E8F0"/>
   </Borders>
  </Style>
 </Styles>
 ${sheetsXml}
</Workbook>`;

    const finalName = tenFile.endsWith('.xls') || tenFile.endsWith('.xlsx')
        ? tenFile.replace(/\.xlsx$/i, '.xls')
        : `${tenFile}.xls`;
    const blob = new Blob(['\uFEFF' + workbookXml], { type: 'application/vnd.ms-excel;charset=utf-8;' });
    taiXuongBlob(blob, finalName);
    return true;
}

/**
 * Xuất báo cáo Excel 1 sheet (.xls chuẩn SpreadsheetML UTF-8).
 */
export function xuatBaoCaoExcel(tenFile, tenSheet, tieuDeCot = [], cacDong = []) {
    return xuatBaoCaoExcelNhieuSheet(tenFile, [{ tenSheet, tieuDeCot, cacDong }]);
}

/**
 * Xuất tệp CSV chuẩn UTF-8 BOM mở được trực tiếp trong Excel mà không lỗi font tiếng Việt.
 */
export function xuatTepCsv(tenFile, tieuDeCot = [], cacDong = []) {
    const quote = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const header = tieuDeCot.map(quote).join(',');
    const rows = cacDong.map((dong) => (Array.isArray(dong) ? dong : []).map(quote).join(','));
    const csv = '\uFEFF' + [header, ...rows].join('\r\n');
    const finalName = tenFile.endsWith('.csv') ? tenFile : `${tenFile}.csv`;
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    taiXuongBlob(blob, finalName);
    return true;
}

/**
 * Xuất tệp GeoJSON chuẩn WGS84.
 */
export function xuatTepGeoJson(tenFile, features = []) {
    const fc = {
        type: 'FeatureCollection',
        generated_at: new Date().toISOString(),
        features,
    };
    const finalName = tenFile.endsWith('.geojson') ? tenFile : `${tenFile}.geojson`;
    const blob = new Blob([JSON.stringify(fc, null, 2)], { type: 'application/geo+json;charset=utf-8;' });
    taiXuongBlob(blob, finalName);
    return true;
}
