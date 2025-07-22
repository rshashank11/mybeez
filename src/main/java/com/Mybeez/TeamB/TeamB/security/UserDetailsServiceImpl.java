package com.Mybeez.TeamB.TeamB.security;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import com.Mybeez.TeamB.TeamB.repository.UserRepository;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import com.Mybeez.TeamB.TeamB.model.User;
import org.springframework.security.authentication.DisabledException;


@Service
public class UserDetailsServiceImpl implements UserDetailsService {

    @Autowired
    private UserRepository userRepository;

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User Not Found with email: " + email));

        if (user.isBanned()) {
            throw new DisabledException("Your account has been banned.");
        }

        if (user.isDeleted()) {
            throw new DisabledException("Your account has been deleted.");
        }

        if (!user.isActive()) {
            throw new DisabledException("Your account is inactive.");
        }

        return user;
    }
}