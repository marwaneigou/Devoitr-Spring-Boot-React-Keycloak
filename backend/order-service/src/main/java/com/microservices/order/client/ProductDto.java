package com.microservices.order.client;

public record ProductDto(Long id, String name, Double price, Integer stock) {
}
