package com.example.springdemo.Mapper;

import com.example.springdemo.domain.ads_plu_city_rural_ratio_f_y;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface ads_plu_city_rural_ratio_f_yMapper {
    List<ads_plu_city_rural_ratio_f_y> getads_plu_city_rural_ratio_f_yList();
}
