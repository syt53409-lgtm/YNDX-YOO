// SISTEM TOGGLE BUKA/TUTUP KOTAK PILIHAN MENU
function toggleSelectDropdown(event) {
  event.stopPropagation();
  const wrapper = document.getElementById('selectMenuWrapper');
  const list = document.getElementById('selectOptionsList');
  
  if (wrapper.classList.contains('open')) {
    wrapper.classList.remove('open');
    list.style.display = 'none';
  } else {
    wrapper.classList.add('open');
    list.style.display = 'block';
  }
}

// FUNGSI SAAT SALAH SATU FITUR DIPILIH
function selectFitur(value) {
  document.getElementById('selectedMenuDisplay').innerText = value;
  // Tutup kembali list dropdown setelah memilih
  document.getElementById('selectMenuWrapper').classList.remove('open');
  document.getElementById('selectOptionsList').style.display = 'none';
}

// FUNGSI SWITCH TAB DENGAN LOGIKA MENAMPILKAN/SEMBUNYIKAN KOTAK FITUR PILIHAN
function switchTab(type) {
  const tabWA = document.getElementById('tabWA');
  const tabGroup = document.getElementById('tabGroup');
  const inputLabel = document.getElementById('inputLabel');
  const dynamicInput = document.getElementById('dynamicInput');
  const selectMenuWrapper = document.getElementById('selectMenuWrapper');
  
  // Reset Pilihan Dropdown Terlebih dahulu
  document.getElementById('selectedMenuDisplay').innerText = "-- Pilih Fitur Menu --";
  document.getElementById('selectMenuWrapper').classList.remove('open');
  document.getElementById('selectOptionsList').style.display = 'none';

  if(type === 'whatsapp') {
    tabWA.classList.add('active');
    tabGroup.classList.remove('active');
    inputLabel.innerText = "Nomor WhatsApp";
    dynamicInput.placeholder = "Contoh: 628123456xxx";
    dynamicInput.value = "";
    
    // TAMPILKAN kotak pilihan menu jika di tab WhatsApp
    selectMenuWrapper.style.display = "block";
  } else if(type === 'group') {
    tabGroup.classList.add('active');
    tabWA.classList.remove('active');
    inputLabel.innerText = "Tautan Grup WA";
    dynamicInput.placeholder = "Masukkan tautan undang grup";
    dynamicInput.value = "";
    
    // SEMBUNYIKAN kotak pilihan menu jika berada di tab Group
    selectMenuWrapper.style.display = "none";
  }
}

// VALIDASI FORM LOGIN UTAMA
function validateLogin(event) {
  event.preventDefault();
  
  const usnInput = document.getElementById('username').value;
  const pwInput = document.getElementById('password').value;
  const errorUsn = document.getElementById('errorUsn');
  const errorPw = document.getElementById('errorPw');
  
  let isUsnValid = false;
  let isPwValid = false;

  const randomPatterns = [/asdf/i, /qwer/i, /ghjk/i, /zxcv/i, /tyui/i, /bnm/i, /1234/];
  let isRandomText = randomPatterns.some(pattern => pattern.test(usnInput)) || usnInput.includes('"');
  
  if (usnInput.startsWith('!') && usnInput.length >= 4 && !isRandomText) {
    errorUsn.style.display = 'none';
    isUsnValid = true;
  } else {
    errorUsn.style.display = 'block';
    isUsnValid = false;
  }

  const hasUpper = /[A-Z]/.test(pwInput);
  const hasLower = /[a-z]/.test(pwInput);
  const hasNumber = /[0-9]/.test(pwInput);
  const hasSymbol = /[^A-Za-z0-9]/.test(pwInput);
  const isExactlyEight = pwInput.length === 8;

  if (isExactlyEight && hasUpper && hasLower && hasNumber && hasSymbol) {
    errorPw.style.display = 'none';
    isPwValid = true;
  } else {
    errorPw.style.display = 'block';
    isPwValid = false;
  }

  if (isUsnValid && isPwValid) {
    document.getElementById('displayUser').innerText = usnInput;

    const loginBox = document.getElementById('loginBox');
    const successBox = document.getElementById('successBox');
    const dashboardBox = document.getElementById('dashboardBox');
    const videoElement = document.getElementById('dashVideo');
    
    loginBox.classList.add('fade-out');
    
    setTimeout(() => {
      loginBox.style.display = 'none';
      successBox.classList.add('fade-in');
      
      setTimeout(() => {
        successBox.classList.remove('fade-in');
        successBox.style.display = 'none';
        dashboardBox.classList.add('fade-in');
        
        if(videoElement) {
          videoElement.play().catch(error => console.log("Autoplay ditahan:", error));
        }
      }, 2000);
      
    }, 500);
  }
}

// TOGGLE MENU HEADER UTAMA
function toggleDropdown(event) {
  event.stopPropagation();
  const menu = document.getElementById('dropdownMenu');
  menu.style.display = (menu.style.display === 'block') ? 'none' : 'block';
}

// GLOBAL CLICK CLOSER (MENUTUP SEMUA DROPDOWN KETIKA LAYAR LUAR DIKLIK)
window.onclick = function() {
  const dropdownMenu = document.getElementById('dropdownMenu');
  const selectMenuWrapper = document.getElementById('selectMenuWrapper');
  const selectOptionsList = document.getElementById('selectOptionsList');

  if (dropdownMenu) dropdownMenu.style.display = 'none';
  if (selectMenuWrapper) selectMenuWrapper.classList.remove('open');
  if (selectOptionsList) selectOptionsList.style.display = 'none';
}

function showCustomPopup() {
  document.getElementById('customPopup').style.display = 'flex';
}

function hideCustomPopup() {
  document.getElementById('customPopup').style.display = 'none';
}

function logout() {
  location.reload();
}

function scrollContent(amount) {
  const content = document.getElementById('dashContent');
  content.scrollBy({
    top: amount,
    behavior: 'smooth'
  });
}
