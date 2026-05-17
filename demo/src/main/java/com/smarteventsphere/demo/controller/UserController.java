package com.smarteventsphere.demo.controller;

import com.smarteventsphere.demo.model.User;
import com.smarteventsphere.demo.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@CrossOrigin

public class UserController {

    @Autowired
    UserRepository userRepository;



    // ==========================
    // REGISTER
    // ==========================

    @PostMapping("/register")

    public String registerUser(
            @RequestBody User user){

        User existingUser =
        userRepository.findByEmail(
            user.getEmail()
        );

        if(existingUser != null){

            return "Email Already Registered";

        }

        userRepository.save(user);

        return "Registration Successful";

    }



    // ==========================
    // LOGIN
    // ==========================

    @PostMapping("/login")

    public String loginUser(
            @RequestBody Map<String, String> body){

        String email =
        body.get("email");

        String password =
        body.get("password");

        User user =
        userRepository.findByEmail(email);

        if(user == null){

            return "User Not Found";

        }

        if(user.getPassword().equals(password)){

            return "Login Successful";

        }

        return "Invalid Password";

    }

}