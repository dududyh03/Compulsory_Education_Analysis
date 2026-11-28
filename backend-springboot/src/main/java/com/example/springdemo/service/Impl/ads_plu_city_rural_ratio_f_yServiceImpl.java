package com.example.springdemo.service.Impl;


import com.example.springdemo.Mapper.ads_plu_city_rural_ratio_f_yMapper;
import com.example.springdemo.domain.ads_plu_city_rural_ratio_f_y;
import com.example.springdemo.service.Iads_plu_city_rural_ratio_f_yService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ads_plu_city_rural_ratio_f_yServiceImpl implements Iads_plu_city_rural_ratio_f_yService {
    @Autowired
    private com.example.springdemo.Mapper.ads_plu_city_rural_ratio_f_yMapper ads_plu_city_rural_ratio_f_yMapper;
    @Override
    public List<ads_plu_city_rural_ratio_f_y> getAllads_plu_city_rural_ratio_f_y() {
        return ads_plu_city_rural_ratio_f_yMapper.getads_plu_city_rural_ratio_f_yList();
    }
}
