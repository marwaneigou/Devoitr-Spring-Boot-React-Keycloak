package com.microservices.order.controller;

import com.microservices.order.entity.Order;
import com.microservices.order.repository.OrderRepository;
import com.microservices.order.client.ProductClient;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

import lombok.extern.slf4j.Slf4j;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
@Slf4j
public class OrderController {

    private final OrderRepository orderRepository;
    private final ProductClient productClient;

    @GetMapping
    public List<Order> getOrders(@AuthenticationPrincipal Jwt jwt) {
        // TODO: If Admin, return all. If Client, return own.
        // For now returning own orders for everyone as a basic impl
        String userId = jwt.getSubject();
        return orderRepository.findByOwnerId(userId);
    }

    @PostMapping
    public Order createOrder(@RequestBody Order order, @AuthenticationPrincipal Jwt jwt) {
        log.info("User {} placing order", jwt.getSubject());
        double total = 0.0;

        if (order.getItems() == null || order.getItems().isEmpty()) {
            throw new RuntimeException("Order must have at least one item");
        }

        for (com.microservices.order.entity.OrderItem item : order.getItems()) {
            var product = productClient.getProductById(item.getProductId());
            if (product.stock() < item.getQuantity()) {
                throw new RuntimeException("Insufficient stock for product: " + product.name());
            }
            item.setPrice(product.price());
            total += product.price() * item.getQuantity();
        }

        order.setOrderDate(LocalDateTime.now());
        order.setOwnerId(jwt.getSubject());
        order.setStatus("CREATED");
        order.setTotalAmount(total);
        return orderRepository.save(order);
    }
}
