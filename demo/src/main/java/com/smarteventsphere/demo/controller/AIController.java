package com.smarteventsphere.demo.controller;

import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController

@CrossOrigin

public class AIController {

    @PostMapping("/chat")

    public String chatWithAI(@RequestBody Map<String, String> body){

        String message = body.get("message").toLowerCase();

        if(message.contains("hello") || message.contains("hi")){

            return "Hello 👋 Welcome to Smart Event Sphere.";

        }

        else if(message.contains("event")){

            return "We currently have AI Workshop, Hackathon and Music Fest events available.";

        }

        else if(message.contains("hackathon")){

            return "Hackathon 2026 is our biggest coding competition 🔥";

        }

        else if(message.contains("ai")){

            return "AI Workshop teaches Machine Learning and Artificial Intelligence basics.";

        }

        else if(message.contains("ticket")){

            return "Tickets are generated instantly with QR codes after booking.";

        }

        else if(message.contains("book")){

            return "Click the Book Now button to reserve your event ticket.";

        }

        else if(message.contains("location")){

            return "Events are available in Chennai, Bangalore and Coimbatore.";

        }

        else if(message.contains("date")){

            return "Please check the event cards for event dates.";

        }

        else if(message.contains("bye")){

            return "Goodbye 👋 Have a great day.";

        }

        else{

            return "I am Smart Event Sphere AI Bot 🤖. Ask me about events, tickets, booking or locations.";

        }

    }

}