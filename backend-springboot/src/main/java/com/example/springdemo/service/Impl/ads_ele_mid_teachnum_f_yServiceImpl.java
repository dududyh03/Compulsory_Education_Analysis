package com.example.springdemo.service.Impl;


import com.example.springdemo.Mapper.ads_ele_mid_teachnum_f_yMapper;
import com.example.springdemo.domain.ads_ele_mid_teachnum_f_y;
import com.example.springdemo.service.Iads_ele_mid_teachnum_f_yService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ads_ele_mid_teachnum_f_yServiceImpl implements Iads_ele_mid_teachnum_f_yService {
    @Autowired
    private com.example.springdemo.Mapper.ads_ele_mid_teachnum_f_yMapper ads_ele_mid_teachnum_f_yMapper;
    @Override
    public List<ads_ele_mid_teachnum_f_y> getAllads_ele_mid_teachnum_f_y() {
        return ads_ele_mid_teachnum_f_yMapper.getads_ele_mid_teachnum_f_yList();
    }
}
