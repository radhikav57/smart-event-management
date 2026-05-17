package com.smarteventsphere.demo.controller;

import com.smarteventsphere.demo.model.Event;
import com.smarteventsphere.demo.repository.EventRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin

public class EventController {

    @Autowired
    EventRepository eventRepository;



    // ==========================
    // GET ALL EVENTS
    // ==========================

    @GetMapping("/events")

    public List<Event> getAllEvents(){

        return eventRepository.findAll();

    }



    // ==========================
    // ADD EVENT
    // ==========================

    @PostMapping("/addEvent")

    public String addEvent(
            @RequestBody Event event){

        eventRepository.save(event);

        return "Event Added Successfully";

    }



    // ==========================
    // DELETE EVENT
    // ==========================

    @DeleteMapping("/deleteEvent/{id}")

    public String deleteEvent(
            @PathVariable Long id){

        eventRepository.deleteById(id);

        return "Event Deleted Successfully";

    }

}