package com.Mybeez.TeamB.TeamB.user.repository;

import com.Mybeez.TeamB.TeamB.user.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Integer> {

}
