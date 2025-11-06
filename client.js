//import transaction function
const {BoardcastAndMonitor} = require('./transaction.js');

const main = async () => {

    //Sample data payload (You can modify these values to test it)
    const symbol = "ETH";
    const price = 5000;
    const timestamp = 1678912345;

    const status = await BoardcastAndMonitor(symbol, price, timestamp);

    console.log(status);

}

main()