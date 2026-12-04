// Fungsi untuk mengambil data buku dari server luar
const API = "https://reqres.in/api/sers"

async function ambilDataUserDariServer(endPoint) {
    try {
        // Ambil data make fetch (menunggu respons server)
        const response = await fetch (endPoint)
        if(response) {
            const API = await response.json()
            const {data} = API;
            console.log(data);
            return true;
        }
         if (!endPoint) {
            throw new Error("gagal data tidak dapat");
            
         }
    } catch (error) {
        console.log(error.message);
    }
}

ambilDataUserDariServer(API);