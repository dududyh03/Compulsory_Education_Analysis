package com.example.springdemo.service.Impl;



import com.example.springdemo.dao.IUserDao;
import com.example.springdemo.dao.UserDaoImpl;
import com.example.springdemo.domain.User;
import com.example.springdemo.service.IUserService;

import java.util.List;

public class UserServiceImpl implements IUserService {
    private IUserDao dao = new UserDaoImpl();
    //实现类实现用户登录
    public User login(String username , String password){

        return dao.selectByUsernameAndPassword(username,password);
    }

}
