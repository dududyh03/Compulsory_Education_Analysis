package com.example.springdemo.Mapper;

import com.example.springdemo.domain.agecount;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface agecountMapper {
    List<agecount> getagecountList();
}
