// Konfirmasi Logout dengan SweetAlert2
document.addEventListener("DOMContentLoaded", function () {
  const logoutButtons = document.querySelectorAll("a[href='login.html']");
  
  logoutButtons.forEach(btn => {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      
      Swal.fire({
        title: 'Konfirmasi Logout',
        text: 'Apakah Anda yakin ingin keluar dari halaman admin?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#295e00',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Ya, Logout',
        cancelButtonText: 'Batal'
      }).then((result) => {
        if (result.isConfirmed) {
          window.location.href = "login.html";
        }
      });
    });
  });
});