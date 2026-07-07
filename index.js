async function fetchData(){
    // This Calls for the API and then Fetches the Data
    let location = $("#inputName").val()
    let requestData =await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=56c3b8d14766986a86abbf215bc63d74&units=metric`);

    // This Turns the Fetched Data Into JSON format 
    let formattedData = await requestData.json();

    // Stores in The City Name into a Variable
    let responseCityName = formattedData.name;

    // Stores in The City Temprature into a Variable
    let responseTemp = formattedData.main.temp;

    // Stores in The City Description into a Variable
    const responseDesc = formattedData.weather[0].description;

    const responseHumidity = formattedData.main.humidity;
    const responseFeelsLike = formattedData.main.feels_like;
    const responsePressure = formattedData.main.pressure;
    const responseVisibility = (formattedData.visibility)/1000;


    // This Function is for the Present Date and Time of that City using TimeStamos and TimeZones
    function getDateTime(timestamp, timezone) {
        const cityDate = new Date((timestamp + timezone) * 1000);

        return {
            date: cityDate.toLocaleDateString("en-GB", {
                timeZone: "UTC",
            }).replace(/\//g, "-"),

            time: cityDate.toLocaleTimeString("en-US", {
                timeZone: "UTC",
                hour: "numeric",
                minute: "2-digit",
                hour12: true,
            }),
        };
    }

    // This Function is for the Present Date and Time of that City using TimeStamos and TimeZones
    async function fetchAQIData(lat,long){
        let AQIdata = await fetch(`https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${long}&appid=56c3b8d14766986a86abbf215bc63d74`)
        let formattedAQIData = await AQIdata.json();
        $("#AQIValue1").text(formattedAQIData.list[0].components.co);
        $("#AQIValue2").text(formattedAQIData.list[0].components.so2);
        $("#AQIValue3").text(formattedAQIData.list[0].components.no);
        $("#AQIValue4").text(formattedAQIData.list[0].components.pm10);
    }

    function convertTo12Hour(time24){
        let [hour, min] = time24.split(":");
        hour = parseInt(hour);

        let ampm = hour >= 12 ? "PM" : "AM";

        hour = hour % 12;

        if(hour == 0) {
            hour = 12;
        }
        return `${hour}:${min} ${ampm}`
    }
    async function getNextFiveDates(locationValue) {
        let fiveDatesData = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${locationValue}&appid=56c3b8d14766986a86abbf215bc63d74&units=metric`);
        let formattedfiveDatesData = await fiveDatesData.json();
        for (let i = 0; i < formattedfiveDatesData.list.length; i += 8) {

            let index = (i / 8) + 1;

            if (index > 5) break;

            const forecast = formattedfiveDatesData.list[i];

            const date = new Date(forecast.dt * 1000);

            const responseDays = date.toLocaleDateString("en-US", { weekday: "long" });
            const responseFiveDate = date.toLocaleDateString("en-GB");
            $(`#Date${index}Days`).text(responseDays);

            $(`#Date${index}Date`).text(responseFiveDate);

            $(`#Date${index}Deg`).text(`${Math.round(forecast.main.temp)}`);
        }
        let temp = []
        let time = []            
        for(let i = 4; i < 10;i++){
            let tempTimeSplit = formattedfiveDatesData.list[i].dt_txt.split(" ")[1];
            time.push(convertTo12Hour(tempTimeSplit));
            let tempTemp = Math.floor(formattedfiveDatesData.list[i].main.temp);
            temp.push(tempTemp);
        }
        for(i = 0; i<=6; i++){
            $(`#todayTime${i+1}`).text(time[i]);
            $(`#todaytemp${i+1}`).text(temp[i]);
        }
    }

    let responseDate = getDateTime(formattedData.dt,formattedData.timezone).date
    let responseTime = getDateTime(formattedData.dt,formattedData.timezone).time
    let responseSunrise = getDateTime(formattedData.sys.sunrise,formattedData.timezone).time
    let responseSunset = getDateTime(formattedData.sys.sunset,formattedData.timezone).time
    let lat = formattedData.coord.lat;
    let long = formattedData.coord.lon;
    fetchAQIData(lat,long);
    getNextFiveDates(location);




    $('#cityName').text(responseCityName);
    $('#cityTemp').text(Math.floor(responseTemp));
    $('#skyDesc').text(responseDesc);
    $("#todaysDate").text(responseDate);
    $("#presentTime").text(responseTime);
    $("#sunriseTime").text(responseSunrise);
    $("#sunsetTime").text(responseSunset);
    $("#humidityValue").text(responseHumidity);
    $("#feelsLikeValue").text(Math.floor(responseFeelsLike));
    $("#pressureValue").text(responsePressure);
    $('#visibilityValue').text(Math.floor(responseVisibility));

    console.log("The Code is Running Perfectly as expected");
}
function checkEnter(){
    if(event.key === "Enter"){
        fetchData();
    }
}