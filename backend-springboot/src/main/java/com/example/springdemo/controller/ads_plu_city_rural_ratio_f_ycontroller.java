package com.example.springdemo.controller;


import com.example.springdemo.domain.ads_plu_city_rural_ratio_f_y;
import com.example.springdemo.service.Iads_plu_city_rural_ratio_f_yService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.io.IOException;
import java.util.List;

@RestController
@CrossOrigin
public class ads_plu_city_rural_ratio_f_ycontroller {
    @Autowired
    private Iads_plu_city_rural_ratio_f_yService iads_plu_city_rural_ratio_f_yService;
    @GetMapping("/ads_plu_city_rural_ratio_f_y")
    public List<ads_plu_city_rural_ratio_f_y> queryOne() throws IOException {
        return iads_plu_city_rural_ratio_f_yService.getAllads_plu_city_rural_ratio_f_y();
    }
}
