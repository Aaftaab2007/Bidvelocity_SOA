package com.bidvelocity.gateway.config;

import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.env.Environment;

@Configuration
public class GatewayConfig {

    @Bean
    public RouteLocator routes(
            RouteLocatorBuilder builder,
            Environment environment) {

        return builder.routes()

                // Authentication
                .route("auth-service", route ->
                        route.path("/api/auth/**")
                                .uri(environment.getRequiredProperty(
                                        "bidvelocity.gateway.auth-url")))

                // Auction
                .route("auction-service", route ->
                        route.path("/api/auctions/**")
                                .uri(environment.getRequiredProperty(
                                        "bidvelocity.gateway.auction-url")))

                // Bidding
                .route("bidding-service", route ->
                        route.path("/api/bids/**")
                                .uri(environment.getRequiredProperty(
                                        "bidvelocity.gateway.bidding-url")))

                // Payment
                .route("payment-service", route ->
                        route.path("/api/payments/**")
                                .uri(environment.getRequiredProperty(
                                        "bidvelocity.gateway.payment-url")))

                // WebSocket
                .route("bidding-websocket", route ->
                        route.path("/ws/**")
                                .uri(environment.getRequiredProperty(
                                        "bidvelocity.gateway.bidding-websocket-url")))

                .build();
    }
}