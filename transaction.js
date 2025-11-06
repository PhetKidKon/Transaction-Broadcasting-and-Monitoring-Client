

const base_url="https://mock-node-wgqbnxruha-as.a.run.app"

async function BoardcastTransaction(symbol, price, timestamp){
    try{
        //Create payload
        const payload = {
            symbol: symbol,
            price: price,
            timestamp: timestamp
        }

        //Send POST request to the API
        const res = await fetch (`${base_url}/broadcast`, {
            method: 'POST',
            headers: {
                'Content-Type' : 'application/json'
            },
            body: JSON.stringify(payload),
        });

        //Check for HTTP errors
        if (!res.ok){
            throw new Error(`HTTP error! status: ${res.status}`);
        }

        const data = await res.json();
        return data.tx_hash;

    }catch (err){
        console.error('Error broadcasting transaction:', err);
        throw err;
    }
}

async function MonitoringStatus(tx_hash){

    try{
        
        //Polling loop to check transaction status until it's no longer PENDING 
        while(true){
                
            //Send GET request to check transaction status
            const res = await fetch(`${base_url}/check/${tx_hash}`, {
                method: 'GET',
                headers: {'Content-Type' : 'application/json'}
            });

            //Check for HTTP errors
            if (!res.ok){
                throw new Error(`HTTP error! status: ${res.status}`);
            }

            //Parse response as JSON
            const data = await res.json();

            //Check tx_hash Response
            if(data.tx_status !== "PENDING"){
                return data.tx_status;
            }

            //If tx_hash is still pending, wait for 3 seconds before retrying
            console.log("Transaction pending... Retry again in 5 seconds.");
            await new Promise(resolve => setTimeout(resolve, 5000));

        }

            
        }catch (err){
            console.error('Error monitoring transaction status:', err);
            throw err;
        }

}

async function BoardcastAndMonitor(symbol, price, timestamp){

    const tx_hash = await BoardcastTransaction(symbol, price, timestamp);

    const Status = await MonitoringStatus(tx_hash);
    
    if(Status !== "TIMEOUT"){
        return `Transaction Status: ${Status}`;
    }else{
        return "Transaction monitoring timed out after 10 attempts.";
    }

}




module.exports = {BoardcastTransaction, MonitoringStatus, BoardcastAndMonitor};