package com.example.springdemo.Mapper;

import com.example.springdemo.domain.ads_ele_area_allnum_f_y;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface ads_ele_area_allnum_f_yMapper {
    List<ads_ele_area_allnum_f_y> getads_ele_area_allnum_f_yList();
}
