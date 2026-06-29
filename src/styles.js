const CSS = `
*{
    box-sizing:border-box;
}

html,
body{
    overflow-x:hidden;
}

.crm-root{
    overflow-x:hidden;
}
  .crm-root { max-width: 430px; margin: 0 auto; min-height: 100vh; position: relative; overflow-x: hidden; background: #F8F4EF; }

  /* splash */
  .splash { position: fixed; inset: 0; background: #006D77; display: flex; flex-direction: column; align-items: center; justify-content: center; z-index: 9999; transition: opacity .5s; }
  .splash-logo { width: 80px; height: 80px; background: #fff; border-radius: 24px; display: flex; align-items: center; justify-content: center; margin-bottom: 20px; box-shadow: 0 8px 32px rgba(0,0,0,.2); }
  .splash-logo span { font-size: 28px; font-weight: 900; color: #006D77; }
  .splash h1 { color: #fff; font-size: 26px; font-weight: 800; }
  .splash p { color: #83C5BE; font-size: 13px; margin-top: 6px; letter-spacing: 2px; text-transform: uppercase; }
  .splash-bar { width: 48px; height: 3px; background: #E9C46A; border-radius: 2px; margin-top: 40px; animation: loadbar 1.6s ease forwards; }
  @keyframes loadbar { from { width: 0 } to { width: 200px } }

  /* login */
  .login-screen { min-height: 100vh; display: flex; flex-direction: column; background: #006D77; }
  .login-header { padding: 60px 28px 32px; text-align: center; }
  .login-logo { width: 72px; height: 72px; background: rgba(255,255,255,.15); border-radius: 20px; display: flex; align-items: center; justify-content: center; margin: 0 auto 16px; border: 2px solid rgba(255,255,255,.3); }
  .login-logo span { font-size: 28px; font-weight: 900; color: #fff; }
  .login-header h1 { color: #fff; font-size: 24px; font-weight: 800; }
  .login-header p { color: #83C5BE; font-size: 13px; margin-top: 4px; }
  .login-card { background: #fff; border-radius: 28px 28px 0 0; flex: 1; padding: 32px 24px 48px; }
  .login-card h2 { font-size: 20px; font-weight: 700; margin-bottom: 6px; }
  .login-card > p { font-size: 14px; color: #718096; margin-bottom: 24px; }
  .role-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; margin-bottom: 22px; }
  .role-btn { padding: 14px 8px; border-radius: 10px; border: 2px solid #E2E8F0; background: #F8F4EF; text-align: center; cursor: pointer; transition: all .2s; }
  .role-btn.sel { border-color: #006D77; background: #EBF5F6; }
  .role-icon { font-size: 22px; margin-bottom: 6px; }
  .role-name { font-size: 11px; font-weight: 600; color: #4A5568; }
  .role-btn.sel .role-name { color: #006D77; }
  .inp-group { margin-bottom: 16px; }
  .inp-group label { font-size: 13px; font-weight: 600; color: #4A5568; margin-bottom: 6px; display: block; }
  .inp { width: 100%; padding: 13px 16px; border-radius: 10px; border: 1.5px solid #E2E8F0; font-size: 15px; color: #2D3748; background: #F8F4EF; outline: none; transition: border .2s; }
  .inp:focus { border-color: #006D77; background: #fff; }
  textarea.inp { resize: vertical; min-height: 80px; }
  .btn-primary { width: 100%; padding: 15px; background: #006D77; color: #fff; border: none; border-radius: 10px; font-size: 16px; font-weight: 700; cursor: pointer; letter-spacing: .3px; transition: all .2s; }
  .btn-primary:active { background: #004E57; transform: scale(.98); }
  .login-hint { margin-top: 18px; padding: 14px; background: #F8F4EF; border-radius: 10px; font-size: 12px; color: #718096; text-align: center; line-height: 1.6; }
  .login-hint strong { color: #4A5568; }

  /* topnav */
  .topnav { background: #006D77; padding: 16px 20px; display: flex; align-items: center; justify-content: space-between; position: sticky; top: 0; z-index: 100; box-shadow: 0 2px 12px rgba(0,109,119,.3); }
  .topnav-left { display: flex; align-items: center; gap: 12px; }
  .nav-logo { width: 36px; height: 36px; background: rgba(255,255,255,.2); border-radius: 10px; display: flex; align-items: center; justify-content: center; }
  .nav-logo span { font-size: 14px; font-weight: 900; color: #fff; }
  .nav-title { font-size: 17px; font-weight: 700; color: #fff; }
  .nav-sub { font-size: 11px; color: #83C5BE; margin-top: 1px; }
  .topnav-right { display: flex; gap: 10px; }
  .icon-btn { width: 38px; height: 38px; background: rgba(255,255,255,.15); border-radius: 10px; border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; color: #fff; font-size: 18px; transition: background .2s; }
  .icon-btn:hover { background: rgba(255,255,255,.25); }

  /* bottom nav */
  .bottomnav { background: #fff; border-top: 1px solid #E2E8F0; padding: 8px 0 20px; display: flex; position: fixed; bottom: 0; left: 50%; transform: translateX(-50%); width: 100%; max-width: 430px; z-index: 100; box-shadow: 0 -4px 20px rgba(0,0,0,.08); }
  .nav-item { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 3px; padding: 8px 4px; cursor: pointer; border: none; background: none; transition: all .15s; }
  .nav-item .n-icon { font-size: 22px; line-height: 1; }
  .nav-item .n-label { font-size: 10px; font-weight: 600; color: #718096; letter-spacing: .3px; }
  .nav-item.active .n-label { color: #006D77; }
  .nav-item.active .n-icon { transform: scale(1.15); }
  .nav-item.fab { position: relative; top: -18px; }
  .fab-circle { width: 56px; height: 56px; background: #006D77; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 16px rgba(0,109,119,.4); font-size: 26px; color: #fff; }

  /* page */
  .page { flex: 1; overflow-y: auto; padding-bottom: 90px; }

  /* dashboard */
  .dash-hero { background: linear-gradient(135deg, #006D77 0%, #004E57 100%); padding: 20px 20px 28px; }
  .dash-date { font-size: 13px; color: #83C5BE; font-weight: 500; }
  .dash-greeting { font-size: 22px; font-weight: 800; color: #fff; margin-top: 4px; }
  .stats-row { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; margin-top: 16px; }
  .stat-card { background: rgba(255,255,255,.15); border-radius: 10px; padding: 12px; text-align: center; border: 1px solid rgba(255,255,255,.2); }
  .stat-num { font-size: 24px; font-weight: 800; color: #fff; }
  .stat-lbl { font-size: 10px; color: #83C5BE; font-weight: 600; text-transform: uppercase; letter-spacing: .5px; margin-top: 2px; }
  .section { padding: 20px; }
.section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    flex-wrap: wrap;
}

.section-title {
    font-size: 16px;
    font-weight: 700;
    flex: 1;
}
    .add-client-btn{
    background:#006D77;
    color:#fff;
    border:none;
    border-radius:8px;
    padding:10px 16px;
    font-size:14px;
    font-weight:700;
    cursor:pointer;
    white-space:nowrap;
    margin-top:20%
}
  .section-link { font-size: 13px; color: #006D77; font-weight: 600; background: none; border: none; cursor: pointer; }
  .quick-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .qa-btn { padding: 18px 16px; border-radius: 16px; border: none; cursor: pointer; display: flex; align-items: center; gap: 12px; transition: all .2s; text-align: left; }
  .qa-btn:active { transform: scale(.97); }
  .qa-btn.primary { background: #006D77; color: #fff; box-shadow: 0 4px 16px rgba(0,109,119,.3); }
  .qa-btn.secondary { background: #fff; color: #2D3748; box-shadow: 0 1px 3px rgba(0,0,0,.08); border: 1.5px solid #E2E8F0; }
  .qa-icon { font-size: 26px; }
  .qa-text strong { display: block; font-size: 14px; font-weight: 700; }
  .qa-text span { font-size: 11px; opacity: .75; }

  /* revenue */
  .revenue-card { background: linear-gradient(135deg, #E9C46A, #C89B2A); border-radius: 16px; padding: 20px; margin-bottom: 4px; color: #fff; }
  .revenue-label { font-size: 12px; font-weight: 600; opacity: .8; text-transform: uppercase; letter-spacing: .5px; }
  .revenue-amt { font-size: 32px; font-weight: 900; margin-top: 4px; }
  .revenue-sub { font-size: 12px; opacity: .8; margin-top: 4px; }

  /* appt card */
  .appt-card { background: #fff; border-radius: 16px; padding: 16px; margin-bottom: 10px; box-shadow: 0 1px 3px rgba(0,0,0,.08); border: 1.5px solid #E2E8F0; transition: all .2s; }
  .appt-top { display: flex; align-items: flex-start; justify-content: space-between; }
  .appt-avatar { width: 44px; height: 44px; border-radius: 50%; background: linear-gradient(135deg, #83C5BE, #006D77); display: flex; align-items: center; justify-content: center; font-size: 16px; font-weight: 700; color: #fff; flex-shrink: 0; }
  .appt-info { flex: 1; margin: 0 10px; }
  .appt-name { font-size: 15px; font-weight: 700; }
  .appt-service { font-size: 12px; color: #718096; margin-top: 2px; }
  .appt-actions { display: flex; gap: 6px; }
  .appt-action-btn { width: 34px; height: 34px; border-radius: 10px; border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 16px; }
  .appt-bottom { display: flex; align-items: center; justify-content: space-between; margin-top: 10px; padding-top: 10px; border-top: 1px solid #E2E8F0; }
  .appt-time { display: flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 600; color: #4A5568; flex-wrap: wrap; }
  .status-badge { padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: .5px; white-space: nowrap; }

  /* calendar */
  .cal-header { background: #fff; padding: 16px 20px; border-bottom: 1px solid #E2E8F0; top: 64px; z-index: 50; }
  .cal-month-nav { display: flex; align-items: center; justify-content: space-between; margin-bottom: 4px; }
  .cal-month { font-size: 18px; font-weight: 800; }
  .cal-nav-btn { width: 36px; height: 36px; border-radius: 10px; border: 1.5px solid #E2E8F0; background: #F8F4EF; cursor: pointer; font-size: 16px; display: flex; align-items: center; justify-content: center; }
  .cal-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 2px; padding: 12px 0 8px; }
  .cal-day-header { text-align: center; font-size: 11px; font-weight: 700; color: #718096; text-transform: uppercase; padding: 6px 0; }
  .cal-day { aspect-ratio: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; border-radius: 10px; cursor: pointer; transition: all .15s; gap: 2px; }
  .day-num { font-size: 14px; font-weight: 600; color: #2D3748; }
  .day-dot { width: 5px; height: 5px; border-radius: 50%; background: #83C5BE; }
  .cal-day.today .day-num { background: #006D77; color: #fff; width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; }
  .cal-day.selected { background: #EBF5F6; }
  .cal-day.other-month .day-num { color: #E2E8F0; }
  .day-appts { padding: 12px 20px; }
  .day-appts-title { font-size: 14px; font-weight: 700; margin-bottom: 12px; color: #4A5568; }

  /* booking */
  .booking-modal { padding: 4px 4px 8px; }
  .step-indicator { display: flex; align-items: center; gap: 6px; margin-bottom: 24px; }
  .step-dot { width: 30px; height: 30px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; flex-shrink: 0; }
  .step-dot.done { background: #006D77; color: #fff; }
  .step-dot.active { background: #006D77; color: #fff; box-shadow: 0 0 0 4px rgba(0,109,119,.2); }
  .step-dot.pend { background: #E2E8F0; color: #718096; }
  .step-line { flex: 1; height: 2px; background: #E2E8F0; }
  .step-line.done { background: #006D77; }
  .step-title { font-size: 20px; font-weight: 800; margin-bottom: 6px; }
  .step-sub { font-size: 14px; color: #718096; margin-bottom: 20px; }
  .service-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .service-card { padding: 16px; border-radius: 10px; border: 2px solid #E2E8F0; background: #fff; cursor: pointer; transition: all .2s; }
  .service-card:active { transform: scale(.97); }
  .service-card.sel { border-color: #006D77; background: #EBF5F6; }
  .svc-icon { font-size: 24px; margin-bottom: 8px; }
  .svc-name { font-size: 13px; font-weight: 700; }
  .svc-dur { font-size: 11px; color: #718096; margin-top: 2px; }
  .svc-price { font-size: 14px; font-weight: 800; color: #006D77; margin-top: 4px; }
  .staff-list { display: flex; flex-direction: column; gap: 10px; }
  .staff-card { padding: 14px 16px; border-radius: 10px; border: 2px solid #E2E8F0; background: #fff; cursor: pointer; transition: all .2s; display: flex; align-items: center; gap: 12px; }
  .staff-card.sel { border-color: #006D77; background: #EBF5F6; }
  .staff-avt { width: 44px; height: 44px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 16px; font-weight: 700; color: #fff; flex-shrink: 0; }

  /* time picker – native time input, clean style */
  .time-picker-wrap { position: relative; }
  .time-inp { width: 100%; padding: 14px 16px; border-radius: 10px; border: 1.5px solid #E2E8F0; font-size: 20px; font-weight: 700; color: #006D77; background: #EBF5F6; outline: none; cursor: pointer; text-align: center; letter-spacing: 2px; }
  .time-inp:focus { border-color: #006D77; }
  .time-hint { font-size: 12px; color: #718096; margin-top: 6px; text-align: center; }

  /* client search */
  .client-search { position: relative; }
  .search-results { position: absolute; top: 100%; left: 0; right: 0; background: #fff; border-radius: 10px; border: 1.5px solid #E2E8F0; box-shadow: 0 4px 16px rgba(0,0,0,.1); z-index: 50; max-height: 200px; overflow-y: auto; margin-top: 4px; }
  .sri { padding: 12px 16px; cursor: pointer; border-bottom: 1px solid #E2E8F0; transition: background .15s; }
  .sri:last-child { border-bottom: none; }
  .sri:hover { background: #F8F4EF; }
  .sri-name { font-size: 14px; font-weight: 600; }
  .sri-phone { font-size: 12px; color: #718096; }
  .btn-add-new { width: 100%; padding: 14px; background: none; border: 2px dashed #006D77; border-radius: 10px; color: #006D77; font-size: 14px; font-weight: 600; cursor: pointer; margin-top: 8px; }
  .booking-summary { background: #fff; border-radius: 16px; padding: 20px; border: 1.5px solid #E2E8F0; margin-bottom: 16px; }
  .summary-row { display: flex; align-items: center; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #E2E8F0; }
  .summary-row:last-child { border-bottom: none; }
  .summary-label { font-size: 13px; color: #718096; font-weight: 500; }
  .summary-value { font-size: 14px; font-weight: 700; text-align: right; }
  .btn-book { width: 100%; padding: 18px; background: #006D77; color: #fff; border: none; border-radius: 10px; font-size: 17px; font-weight: 800; cursor: pointer; letter-spacing: .3px; box-shadow: 0 4px 16px rgba(0,109,119,.35); transition: all .2s; }
  .btn-book:active { transform: scale(.98); background: #004E57; }
  .btn-back { display: flex; align-items: center; gap: 6px; background: none; border: none; color: #006D77; font-size: 15px; font-weight: 600; cursor: pointer; padding: 8px 0; margin-bottom: 8px; }
  .date-inp { width: 100%; padding: 13px 16px; border-radius: 10px; border: 1.5px solid #E2E8F0; font-size: 15px; background: #F8F4EF; outline: none; }
  .date-inp:focus { border-color: #006D77; }
  .status-select { width: 100%; padding: 12px 16px; border-radius: 10px; border: 1.5px solid #E2E8F0; font-size: 14px; background: #F8F4EF; outline: none; cursor: pointer; }

  /* clients */
  .client-card { background: #fff; border-radius: 10px; padding: 14px 16px; margin-bottom: 8px; box-shadow: 0 1px 3px rgba(0,0,0,.08); border: 1.5px solid #E2E8F0; display: flex; align-items: center; gap: 12px; }
  .client-avt { width: 46px; height: 46px; border-radius: 50%; background: linear-gradient(135deg, #83C5BE, #006D77); display: flex; align-items: center; justify-content: center; font-size: 16px; font-weight: 700; color: #fff; flex-shrink: 0; }
  .client-info { flex: 1; min-width: 0; }
  .client-name { font-size: 15px; font-weight: 700; }
  .client-phone { font-size: 12px; color: #718096; margin-top: 2px; }
  .client-count { font-size: 11px; color: #006D77; font-weight: 600; margin-top: 3px; }
  .client-wa { width: 38px; height: 38px; background: #DCF8C6; border-radius: 10px; border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 20px; flex-shrink: 0; }

  /* admin */
  .admin-section { margin-bottom: 24px; }
  .admin-section-title { font-size: 13px; font-weight: 700; color: #718096; text-transform: uppercase; letter-spacing: .8px; margin-bottom: 10px; padding: 0 20px; }
  .admin-card { background: #fff; border-radius: 10px; padding: 14px 16px; margin: 0 20px 8px; box-shadow: 0 1px 3px rgba(0,0,0,.08); border: 1.5px solid #E2E8F0; display: flex; align-items: center; gap: 12px; }
  .admin-avt { width: 44px; height: 44px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 18px; font-weight: 700; color: #fff; flex-shrink: 0; }
  .admin-info { flex: 1; min-width: 0; }
  .admin-name { font-size: 15px; font-weight: 700; }
  .admin-role { font-size: 12px; color: #718096; margin-top: 2px; }
  .admin-actions { display: flex; gap: 6px; flex-shrink: 0; }
  .small-btn { padding: 6px 12px; border-radius: 6px; font-size: 12px; font-weight: 600; border: none; cursor: pointer; }
  .small-btn.edit { background: #EBF5F6; color: #006D77; }
  .small-btn.del { background: #FFF5F5; color: #E53E3E; }
  .add-card-btn { background: none; border: 2px dashed #E2E8F0; border-radius: 10px; margin: 0 20px 8px; padding: 14px; width: calc(100% - 40px); display: flex; align-items: center; gap: 10px; cursor: pointer; color: #006D77; font-size: 14px; font-weight: 600; }

  /* search */
  .search-bar-wrap { padding: 16px 20px; background: #fff; border-bottom: 1px solid #E2E8F0; position: sticky; top: 64px; z-index: 50; }
  .search-inp-wrap { position: relative; }
  .search-inp { width: 100%; box-sizing:border-box; padding: 12px 16px 12px 44px; border-radius: 10px; border: 1.5px solid #E2E8F0; font-size: 15px; background: #F8F4EF; outline: none; }
  .search-inp:focus { border-color: #006D77; background: #fff; }
  .search-icon { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); font-size: 18px; pointer-events: none; }

  /* modal */
  .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,.5); z-index: 1000; display: flex; align-items: flex-end; backdrop-filter: blur(2px); }
  .modal-sheet { background: #fff; border-radius: 24px 24px 0 0; width: 100%; max-height: 88vh; overflow-y: auto; padding: 20px; animation: slideUp .3s ease; }
  @keyframes slideUp { from { transform: translateY(100%) } to { transform: translateY(0) } }
  .modal-handle { width: 36px; height: 4px; background: #E2E8F0; border-radius: 2px; margin: 0 auto 20px; }
  .modal-title { font-size: 18px; font-weight: 800; margin-bottom: 16px; }

  /* toast */
  .toast { position: fixed; bottom: 100px; left: 50%; transform: translateX(-50%); background: #2D3748; color: #fff; padding: 12px 20px; border-radius: 24px; font-size: 14px; font-weight: 600; z-index: 9999; white-space: nowrap; box-shadow: 0 8px 32px rgba(0,0,0,.14); pointer-events: none; animation: fadeIn .3s; }
  @keyframes fadeIn { from { opacity: 0; transform: translateX(-50%) translateY(8px); } to { opacity: 1; transform: translateX(-50%) translateY(0); } }
  .toast.success { background: #38A169; }
  .toast.error { background: #E53E3E; }

  /* success */
  .success-screen { display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 50vh; padding: 40px 20px; text-align: center; }
  .success-icon { width: 80px; height: 80px; background: #F0FFF4; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 40px; margin: 0 auto 20px; animation: popIn .4s ease; }
  @keyframes popIn { from { transform: scale(0) } 60% { transform: scale(1.15) } to { transform: scale(1) } }
  .success-title { font-size: 24px; font-weight: 800; margin-bottom: 8px; }
  .success-sub { font-size: 15px; color: #718096; margin-bottom: 30px; line-height: 1.5; }

  /* misc */
  .empty-state { text-align: center; padding: 48px 24px; color: #718096; }
  .empty-icon { font-size: 48px; margin-bottom: 12px; }
  .empty-text { font-size: 16px; font-weight: 600; color: #4A5568; margin-bottom: 6px; }
  .empty-sub { font-size: 14px; }
  .divider { height: 8px; background: #F8F4EF; border-top: 1px solid #E2E8F0; border-bottom: 1px solid #E2E8F0; }
  .profile-row { display: flex; align-items: center; gap: 16px; padding: 20px; background: #fff; margin-bottom: 8px; }
  .profile-avt { width: 64px; height: 64px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 26px; font-weight: 700; color: #fff; flex-shrink: 0; }
  .profile-name { font-size: 18px; font-weight: 800; }
  .profile-role { font-size: 13px; color: #718096; margin-top: 3px; }
  .info-row { padding: 14px 20px; background: #fff; border-bottom: 1px solid #E2E8F0; display: flex; align-items: center; justify-content: space-between; }
  .info-label { font-size: 13px; color: #718096; }
  .info-value { font-size: 14px; font-weight: 600; }
  .color-swatches { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 6px; }
  .color-swatch { width: 32px; height: 32px; border-radius: 50%; cursor: pointer; transition: transform .15s; }
  .color-swatch:hover { transform: scale(1.1); }
  .danger-btn { width: 100%; padding: 14px; background: none; border: none; color: #E53E3E; font-weight: 600; cursor: pointer; font-size: 14px; margin-top: 8px; }
  .ghost-btn { width: 100%; padding: 14px; background: none; border: none; color: #718096; font-size: 14px; cursor: pointer; margin-top: 8px; }
  .price-inp { font-size: 20px; font-weight: 700; color: #006D77; text-align: center; letter-spacing: 1px; }
  .new-client-form { background: #F8F4EF; border-radius: 12px; padding: 16px; margin-top: 8px; border: 1.5px dashed #83C5BE; }
  .appt-staff-tag { font-size: 11px; color: #718096; margin-top: 2px; }
;

  /* quick status buttons on appointment card */
  .appt-quick-status { display: flex; gap: 6px; margin: 10px 0 4px; }
  .qs-btn { flex: 1; padding: 7px 4px; border-radius: 8px; border: none; font-size: 12px; font-weight: 700; cursor: pointer; transition: opacity .15s; }
  .qs-btn:hover { opacity: .8; }
  .qs-btn.cancel { background: #FFF5F5; color: #E53E3E; }
  .qs-btn.noshow { background: #FFFFF0; color: #D69E2E; }
  .qs-btn.done   { background: #F0FFF4; color: #38A169; }

`;

export default CSS;
