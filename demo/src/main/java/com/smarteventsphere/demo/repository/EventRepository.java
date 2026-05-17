package com.smarteventsphere.demo.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.smarteventsphere.demo.model.Event;

public interface EventRepository
        extends JpaRepository<Event, Long> {

}