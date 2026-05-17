package com.smarteventsphere.demo.model;

import jakarta.persistence.*;

@Entity

public class Event {

    @Id

    @GeneratedValue(strategy = GenerationType.IDENTITY)

    private Long id;

    private String title;

    private String date;

    private String location;



    // ==========================
    // GETTERS
    // ==========================

    public Long getId() {

        return id;

    }

    public String getTitle() {

        return title;

    }

    public String getDate() {

        return date;

    }

    public String getLocation() {

        return location;

    }



    // ==========================
    // SETTERS
    // ==========================

    public void setId(Long id) {

        this.id = id;

    }

    public void setTitle(String title) {

        this.title = title;

    }

    public void setDate(String date) {

        this.date = date;

    }

    public void setLocation(String location) {

        this.location = location;

    }

}