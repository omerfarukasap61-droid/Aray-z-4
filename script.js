// Sayfa yüklendiğinde çalışacak kodlar
document.addEventListener('DOMContentLoaded', () => {

    const filterForm = document.getElementById('filter-form');
    const welcomeMessage = document.querySelector('.welcome-message');

    // Filtre formu gönderildiğinde (butona tıklandığında)
    filterForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Sayfanın yeniden yüklenmesini engelle
        
        // Hoşgeldiniz mesajını gizle
        if (welcomeMessage) {
            welcomeMessage.style.display = 'none';
        }

        // Form verilerini toplamak yerine basit bir uyarı göster
        alert('Filtreleme yapılıyor...');
        
        // Gerçek bir uygulamada burada sunucuya istek atılır
        // ve dönen sonuçlar .listings içine .card olarak eklenir.

        // Örnek:
        // const formData = new FormData(filterForm);
        // const rbc_min = formData.get('rbc_min_input_name');
        // Sunucuya bu verilerle istek atılır.
    });

});
