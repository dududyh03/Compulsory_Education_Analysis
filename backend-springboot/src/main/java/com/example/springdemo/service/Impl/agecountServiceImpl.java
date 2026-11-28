package com.example.springdemo.service.Impl;


import com.example.springdemo.Mapper.agecountMapper;
import com.example.springdemo.domain.agecount;
import com.example.springdemo.service.IagecountService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class agecountServiceImpl implements IagecountService {
    @Autowired
    private agecountMapper agecountMapper;
    @Override
    public List<agecount> getAllagecount() {
        return agecountMapper.getagecountList();
    }
}
