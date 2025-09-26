const Forecast = ({ data }) => {
    const daily = data.list.filter((item) => {
        return item.dt_txt.includes("12:00:00");
    })
    return (
        <div className="mt-8 grid grid-cols-2 md:grid-cols-5 gap-6 mx-auto max-w-4xl">
            {daily.map((day, idx) => (
                <div key={idx} className="bg-white p-4 rounded shadow text-center">
                    <p className="font-semibold mb-1">{new Date(day.dt_txt).toLocaleDateString()}</p>
                    <p className="mb-1">{day.main.temp}°C</p>
                    <p>{day.weather[0].main}</p>
                </div>
            ))}
        </div>
    );
}
export default Forecast;