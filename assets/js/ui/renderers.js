// assets/js/ui/renderers.js
import { qs, empty, el, rowsToObjects } from "../utils/dom.js";

export function renderAnnouncements(sheet){
  const wrap = qs('#announcements');
  empty(wrap);
  const items = rowsToObjects(sheet);
  if (!items.length) { wrap.append(el('div', {text: 'Chưa có thông báo'})); return; }
  items.forEach(it => {
    const card = el('div', {className:'mb-3'});
    card.append(
      el('h6', {text: it.TieuDe || it['Tiêu đề'] || 'Thông báo'}),
      el('div', {text: it.NoiDung || it['Nội dung'] || ''}),
      el('small', {className:'text-muted', text: it.Ngay || it['Ngày'] || ''}),
    );
    wrap.append(card);
  });
}

export function renderBirthdays(sheet){
  const wrap = qs('#birthdays');
  empty(wrap);
  const items = rowsToObjects(sheet);
  if (!items.length) { wrap.append(el('div', {text:'—'})); return; }
  items.slice(0, 5).forEach(it => {
    const box = el('div', {className:'mb-2 student-card'});
    box.append(
      el('h6', {text: it.HoTen || it['Họ tên'] || 'Bạn'}),
      el('small', {text: `Sinh nhật: ${it.SinhNhat || it['Sinh nhật'] || ''}`})
    );
    wrap.append(box);
  });
}

export function renderStats(sheetHocSinh){
  const total = Math.max(0, (sheetHocSinh?.length || 1) - 1);
  const elTotal = qs('#statTotal');
  elTotal.textContent = String(total);
}

export function renderStudents(sheet){
  const list = qs('#studentsList');
  empty(list);
  const items = rowsToObjects(sheet);
  if (!items.length) {
    list.append(el('div', {text:'Chưa có dữ liệu học sinh'}));
    return;
  }
  items.forEach(it => {
    const col = el('div', {className:'col-12 col-md-6 col-xl-4'});
    const card = el('div', {className:'student-card h-100'});
    card.append(
      el('h6', {text: it.HoTen || it['Họ tên'] || '—'}),
      el('small', {text: (it.Lop || it['Lớp'] || '') + (it.Ma || it['Mã'] ? ` • Mã: ${it.Ma || it['Mã']}` : '')})
    );
    col.append(card);
    list.append(col);
  });
}

export function renderTimetable(sheet){
  const wrap = qs('#timetableWrap');
  empty(wrap);
  if (!sheet?.length) { wrap.append(el('div', {text:'Chưa có thời khóa biểu'})); return; }
  const table = el('table', {className:'table table-sm table-striped align-middle'});
  const thead = el('thead');
  const tbody = el('tbody');
  const [header, ...rows] = sheet;
  const trHead = el('tr');
  header.forEach(h => trHead.append(el('th', {text: h || ''})));
  thead.append(trHead);
  rows.forEach(r => {
    const tr = el('tr');
    header.forEach((_, i) => tr.append(el('td', {text: r?.[i] ?? ''})));
    tbody.append(tr);
  });
  table.append(thead, tbody);
  wrap.append(table);
}
