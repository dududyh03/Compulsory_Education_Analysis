package com.example.springdemo.controller;



import com.example.springdemo.domain.agecount;
import com.example.springdemo.service.IagecountService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.io.IOException;
import java.sql.SQLException;
import java.util.List;

@RestController
@CrossOrigin
public class agecountcontroller {
    @Autowired
    private IagecountService iagecountService;
    @GetMapping("/agecount")
    public List<agecount> queryOne() throws IOException {
        return iagecountService.getAllagecount();
    }
}
