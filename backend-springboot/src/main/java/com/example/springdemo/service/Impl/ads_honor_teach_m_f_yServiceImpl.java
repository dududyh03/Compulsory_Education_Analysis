package com.example.springdemo.service.Impl;


import com.example.springdemo.Mapper.ads_honor_teach_m_f_yMapper;
import com.example.springdemo.domain.ads_honor_teach_m_f_y;
import com.example.springdemo.service.Iads_honor_teach_m_f_yService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ads_honor_teach_m_f_yServiceImpl implements Iads_honor_teach_m_f_yService {
    @Autowired
    private com.example.springdemo.Mapper.ads_honor_teach_m_f_yMapper ads_honor_teach_m_f_yMapper;
    @Override
    public List<ads_honor_teach_m_f_y> getAllads_honor_teach_m_f_y() {
        return ads_honor_teach_m_f_yMapper.getads_honor_teach_m_f_yList();
    }
}
