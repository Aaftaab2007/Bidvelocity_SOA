import { useEffect } from "react";
import { Client } from "@stomp/stompjs";
import { webSocketUrl } from "../services/api";

const useWebSocket = (auctionId, onBid) => {

  useEffect(() => {

    if (!auctionId) {
      return;
    }

    const client = new Client({

      brokerURL: webSocketUrl,

      reconnectDelay: 5000,

      onConnect: () => {

        console.log(
          `✅ WebSocket connected for auction ${auctionId}`
        );

        client.subscribe(
          `/topic/auction/${auctionId}`,
          (message) => {

            if (message.body) {

              const bid = JSON.parse(message.body);

              console.log(
                "🔥 Realtime bid received:",
                bid
              );

              onBid(bid);
            }
          }
        );
      },

      onStompError: (frame) => {

        console.error(
          "❌ STOMP error:",
          frame
        );

      },

      onWebSocketError: (error) => {

        console.error(
          "❌ WebSocket error:",
          error
        );

      },

      onDisconnect: () => {

        console.log(
          "WebSocket disconnected"
        );

      }

    });

    client.activate();

    return () => {
      client.deactivate();
    };

  }, [auctionId, onBid]);

};

export default useWebSocket;