const Error = ({ err }) => {
    console.log(err, 'error comp');
    return (
        <div className="bg-red-100 text-red-700 p-4 rounded shadow text-center mt-8 mx-auto max-w-md">
            <div className="mb-2">{err}</div>
            <p>City not found, Please enter a valid city name</p>
        </div>
    );
}
export default Error; 