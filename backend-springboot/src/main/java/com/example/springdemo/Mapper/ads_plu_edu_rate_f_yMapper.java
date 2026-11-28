package com.example.springdemo.Mapper;


import com.example.springdemo.domain.ads_plu_edu_rate_f_y;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface ads_plu_edu_rate_f_yMapper {
    List<ads_plu_edu_rate_f_y> getads_plu_edu_rate_f_yList();
}
