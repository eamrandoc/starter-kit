import { Server } from "http";
import config from "./config";
import app from "./app";


// // Handle uncaught exceptions (must be at top)
process.on('uncaughtException', (error) => {
    console.error('❌ Uncaught Exception detected:', error);
    process.exit(1);
});

const startServer = async () => {
//     // This variable will hold our server instance
    let server: Server;
    try {
//         // Start the server
        server = app.listen(config.port, () => {
            console.log(`🚀 Server is running on http://localhost:${config.port}`);
        });

//         // Function to gracefully shut down the server
        const exitHandler = () => {
            if (server) {
                server.close(() => {
                    console.log('Server closed gracefully.');
                    process.exit(1); // Exit with a failure code
                });
            } else {
                process.exit(1);
            }
        };

//         // Handle unhandled promise rejections
        process.on('unhandledRejection', (error) => {
            console.log('Unhandled Rejection is detected, we are closing our server...');
            if (server) {
                server.close(() => {
                    console.log(error);
                    process.exit(1);
                });
            } else {
                process.exit(1);
            }
        });
//         // Handle SIGINT (Ctrl + C)
        process.on('SIGINT', () => {
            console.log('⚠️ SIGINT received. Shutting down...');
            if (server) {
                server.close(() => {
                    console.log('🛑 Server closed.');
                    process.exit(0);
                });
            }
        });

//         // Handle SIGTERM (for production environments like Docker)
        process.on('SIGTERM', () => {
            console.log('⚠️ SIGTERM received. Shutting down...');
            if (server) {
                server.close(() => {
                    console.log('🛑 Server closed.');
                    process.exit(0);
                });
            }
        });
    } catch (error) {
//         console.error("❌ Server failed to start:", error);
//         process.exit(1);
    }
};

startServer();
