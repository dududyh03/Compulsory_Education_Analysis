package com.example.springdemo.Mapper;

import com.example.springdemo.domain.ads_honor_teach_m_f_y;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface ads_honor_teach_m_f_yMapper {
    List<ads_honor_teach_m_f_y> getads_honor_teach_m_f_yList();
}
