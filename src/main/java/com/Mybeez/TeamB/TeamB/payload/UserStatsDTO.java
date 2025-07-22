package com.Mybeez.TeamB.TeamB.payload;


public class UserStatsDTO {
    private long totalUsers;
    private long activeUsers;
    private long inactiveUsers;

    public UserStatsDTO(long activeUsers, long inactiveUsers) {
    public UserStatsDTO(long totalUsers, long activeUsers, long inactiveUsers) {
            this.totalUsers = totalUsers;
            this.activeUsers = activeUsers;
            this.inactiveUsers = inactiveUsers;
        }

        // Getters and setters
        public long getTotalUsers() {
            return totalUsers;
        }

        public void setTotalUsers(long totalUsers) {
            this.totalUsers = totalUsers;
        }

        public long getActiveUsers() {
            return activeUsers;
        }