const Weather = ({ data }) => {
    return (
        <div className="mt-8 p-6 bg-white rounded shadow-md max-w-md mx-auto text-center">
            <h2 className="text-2xl font-bold mb-2">{data.name}</h2>
            <p className="text-lg mb-1">{data.main.temp}°C</p>
            <p className="mb-1">{data.weather[0].main}</p>
            <p>Humidity: {data.main.humidity}%</p>
        </div>
    );
}
export default Weather;