package com.example.springdemo.service.Impl;


import com.example.springdemo.Mapper.ads_mid_area_allnum_f_yMapper;
import com.example.springdemo.domain.ads_mid_area_allnum_f_y;
import com.example.springdemo.service.Iads_mid_area_allnum_f_yService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ads_mid_area_allnum_f_yServiceImpl implements Iads_mid_area_allnum_f_yService {
    @Autowired
    private com.example.springdemo.Mapper.ads_mid_area_allnum_f_yMapper ads_mid_area_allnum_f_yMapper;
    @Override
    public List<ads_mid_area_allnum_f_y> getAllads_mid_area_allnum_f_y() {
        return ads_mid_area_allnum_f_yMapper.getads_mid_area_allnum_f_yList();
    }
}
