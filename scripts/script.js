let chart;

async function buscarClima(){

    let cidade = document.getElementById("cidade").value;

    try {
        let geo = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${cidade}`
        );

        let geoDados = await geo.json();

        if(!geoDados.results){
            alert("Cidade não encontrada");
            return;
        }

        let lat = geoDados.results[0].latitude;
        let lon = geoDados.results[0].longitude;
        let nome = geoDados.results[0].name;

        document.getElementById("nomeCidade").textContent = nome;

        let clima = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=temperature_2m`
        );

        let dados = await clima.json();

        let temperaturas = dados.hourly.temperature_2m.slice(0, 8);
        let horas = dados.hourly.time.slice(0, 8);

        document.getElementById("temperatura").textContent =
        temperaturas[0] + " °C";

        atualizarGrafico(horas, temperaturas);

    } catch (erro){
        alert("Erro ao buscar dados");
    }
}

function atualizarGrafico(labels, dados){

    if(chart){
        chart.destroy();
    }

    const ctx = document.getElementById('grafico');

    chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Temperatura °C',
                data: dados,
                borderWidth: 2
            }]
        },
        options: {
            responsive: true
        }
    });

}
function usarLocalizacao(){

    if(navigator.geolocation){

      navigator.geolocation.getCurrentPosition(
        (posicao) => {

        let lat = posicao.coords.latitude
        let lon = posicao.coords.longitude

        buscarClimaPorCoordenadas(lat, lon)

        },() => {alert("Não foi possível obter a localização")})
    }else{
        alert("Geolocalização não suportada")
    }

}
async function buscarClimaPorCoordenadas(lat, lon){

    try {

    let clima = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=temperature_2m`
    )

    let dados = await clima.json()

    let temperaturas = dados.hourly.temperature_2m.slice(0, 8)
    let horas = dados.hourly.time.slice(0, 8)

    document.getElementById("temperatura").textContent =
    temperaturas[0] + " °C"

    document.getElementById("nomeCidade").textContent =
    "Localização atual"

    atualizarGrafico(horas, temperaturas)

    } catch {
        alert("Erro ao buscar clima")
    }

}