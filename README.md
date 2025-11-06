# Transaction Broadcasting and Monitoring Client

This project is coding assigment for a job application. Problem 3 :  Transaction Broadcasting and Monitoring Client.

## Overview

This module provides two main JavaScript functions that interact with an HTTP server:
1. Boardcast a transaction to the API endpoint.
2. Monitor the transaction status until it is finalization.

## System Design

The system have 2 main components:
1. **Client Layer** 

    This Layer use for sending requests and receiving response from the HTTP server by using function in function layer. 
2. **Function Layer**

    This Layer are main function to interact with HTTP server and return response to Client.
    - **BoardcastTransaction** 
    
        this function will get data in JSON payload and send a POST request to Boardcast API and return tx_hash for check status.

        Payload Structure

        ```json
        {
            "symbol" : string, //Transaction symbol e.g., BTC
            "price" : unit64, //Symbol price e.g., 100000
            "timestamp" : unit64 //Timestamp of price retrieval
        }
        ```

    - **MonitoringStatus** 

        this function will get tx_hash to send a GET request to Transaction Status Monitoring and return the status.

        if the status are still pending it will repeat a function every 5 seconds until it finalize.

    - **BoardcastAndMonitor**

        this function are get symbol, price and timestamp send it to function BoardcastTransaction 
        
        When it return tx_hash send it to function MonitoringStatus until it get finalize

        Then print the status of this transaction to console log

## Design Decisions Trade-off

- Add Combined function BoardcastTransaction and MonitoringStatus into BoardcastAndMonitor make it easier to use but add more one more function.

- Using Loop Polling for status are less efficient than WebSocket for case you want to make it to real-time update.

- Using while infinity loop to polling for status until its finalize can make a problem high memory usage if you call function for multiple times or API are unstable to return a finalize status to stop loop

## Design Decisions Trade-off

- The HTTP server provides 2 API Endpoint:
    * POST /boardcast send JSON payload to it and return to { tx_hash }
    * GET /check/{tx_hash} and return to { tx_status }

- The final transaction status will eventually return other than "PENDING".

- It have limits by Network latency and API rate limits.
  

## How to Run

First you need to have node.js, after that you can use this command to run

```sh
    node client.js
```

Or You can import function in transaction.js to use it in your project.

## Example Run

You can call BoardcastAndMonitor from your client or use my client in client.js to run code.

Input

```sh
    symbol="ETH"
    price=5000
    timestamp=1678912345
```

Output
```sh
    Transaction pending... Retry again in 5 seconds.
    Transaction pending... Retry again in 5 seconds.
    Transaction Status: CONFIRMED
```

Explain : First it will wait until Transaction start to pending if not its will call back as Error, After Transaction start to pending it will call status until status are not pending. This process will take time depends on API endpoint or network latency. After status change to other than pending it will return status, it usually confirm but if you sending data too much or frequency it can turn to failed, if tx_hash are wrong or it doesn't exist it will return DNE.