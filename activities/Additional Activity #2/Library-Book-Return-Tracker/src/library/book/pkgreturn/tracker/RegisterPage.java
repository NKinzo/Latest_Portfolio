package library.book.pkgreturn.tracker;

import java.awt.Color;
import java.awt.event.*;
import javax.swing.*;
import java.io.*; 
import java.util.*;

public class RegisterPage extends javax.swing.JFrame {
  ////////////  Ang Basic Encryption  //////////// 
       public static String Encryption(String PassData, int key ) {
           char[] chars = PassData.toCharArray();
           for (int i = 0; i < chars.length; i++) {
           chars[i] += key;
           }
           return new String(chars);
           }
       
    private static final java.util.logging.Logger logger = java.util.logging.Logger.getLogger(RegisterPage.class.getName());

 
    public RegisterPage() {
        initComponents();
        
        setupRegisterUsernamePlaceholder();
        setupRegisterPasswordPlaceholder();
        
        RevealPassword.setSelected(false);
        
        javax.swing.SwingUtilities.invokeLater( () ->  this.requestFocusInWindow()  );
        
    }

  
    @SuppressWarnings("unchecked")
    // <editor-fold defaultstate="collapsed" desc="Generated Code">//GEN-BEGIN:initComponents
    private void initComponents() {

        jDesktopPane1 = new javax.swing.JDesktopPane();
        jPanel1 = new javax.swing.JPanel();
        jLabel12 = new javax.swing.JLabel();
        jLabel13 = new javax.swing.JLabel();
        jLabel14 = new javax.swing.JLabel();
        jLabel10 = new javax.swing.JLabel();
        jLabel8 = new javax.swing.JLabel();
        jPanel2 = new javax.swing.JPanel();
        RegisterUsername = new javax.swing.JTextField();
        RegisterPassword = new javax.swing.JPasswordField();
        jSeparator1 = new javax.swing.JSeparator();
        jSeparator2 = new javax.swing.JSeparator();
        jLabel2 = new javax.swing.JLabel();
        jLabel3 = new javax.swing.JLabel();
        EXITBUTTON = new javax.swing.JLabel();
        RegisterButton = new javax.swing.JButton();
        LoginPageBack = new javax.swing.JButton();
        jLabel6 = new javax.swing.JLabel();
        RevealPassword = new javax.swing.JCheckBox();
        LabelLOGIN = new javax.swing.JLabel();

        setDefaultCloseOperation(javax.swing.WindowConstants.EXIT_ON_CLOSE);
        setUndecorated(true);

        jDesktopPane1.setBorder(javax.swing.BorderFactory.createLineBorder(new java.awt.Color(255, 255, 255)));

        jPanel1.setBackground(new java.awt.Color(36, 73, 82));
        jPanel1.setLayout(new org.netbeans.lib.awtextra.AbsoluteLayout());

        jLabel12.setBackground(new java.awt.Color(0, 0, 0));
        jLabel12.setFont(new java.awt.Font("Serif", 3, 78)); // NOI18N
        jLabel12.setForeground(new java.awt.Color(255, 255, 255));
        jLabel12.setText("Tracker");
        jPanel1.add(jLabel12, new org.netbeans.lib.awtextra.AbsoluteConstraints(210, 280, 270, -1));

        jLabel13.setBackground(new java.awt.Color(0, 0, 0));
        jLabel13.setFont(new java.awt.Font("Serif", 3, 78)); // NOI18N
        jLabel13.setForeground(new java.awt.Color(255, 255, 255));
        jLabel13.setText("Return");
        jPanel1.add(jLabel13, new org.netbeans.lib.awtextra.AbsoluteConstraints(100, 190, 250, -1));

        jLabel14.setBackground(new java.awt.Color(0, 0, 0));
        jLabel14.setFont(new java.awt.Font("Serif", 3, 78)); // NOI18N
        jLabel14.setForeground(new java.awt.Color(255, 255, 255));
        jLabel14.setText("Book");
        jPanel1.add(jLabel14, new org.netbeans.lib.awtextra.AbsoluteConstraints(20, 110, 230, -1));

        jLabel10.setFont(new java.awt.Font("Segoe UI Variable", 0, 12)); // NOI18N
        jLabel10.setForeground(new java.awt.Color(255, 255, 255));
        jLabel10.setText("Project purposes only. -Cedenio");
        jPanel1.add(jLabel10, new org.netbeans.lib.awtextra.AbsoluteConstraints(330, 520, 170, -1));

        jLabel8.setIcon(new javax.swing.ImageIcon(getClass().getResource("/image/BackgroundLibrary.jpg"))); // NOI18N
        jLabel8.setText("jLabel8");
        jPanel1.add(jLabel8, new org.netbeans.lib.awtextra.AbsoluteConstraints(0, 0, 500, 540));

        jPanel2.setBackground(new java.awt.Color(30, 30, 30));
        jPanel2.setLayout(new org.netbeans.lib.awtextra.AbsoluteLayout());

        RegisterUsername.setBackground(new java.awt.Color(30, 30, 30));
        RegisterUsername.setForeground(new java.awt.Color(255, 255, 255));
        RegisterUsername.setBorder(null);
        RegisterUsername.setCaretColor(new java.awt.Color(255, 255, 255));
        RegisterUsername.addFocusListener(new java.awt.event.FocusAdapter() {
            public void focusGained(java.awt.event.FocusEvent evt) {
                RegisterUsernameFocusGained(evt);
            }
            public void focusLost(java.awt.event.FocusEvent evt) {
                RegisterUsernameFocusLost(evt);
            }
        });
        jPanel2.add(RegisterUsername, new org.netbeans.lib.awtextra.AbsoluteConstraints(111, 225, 220, 30));

        RegisterPassword.setBackground(new java.awt.Color(30, 30, 30));
        RegisterPassword.setForeground(new java.awt.Color(255, 255, 255));
        RegisterPassword.setBorder(null);
        RegisterPassword.setCaretColor(new java.awt.Color(255, 255, 255));
        RegisterPassword.addFocusListener(new java.awt.event.FocusAdapter() {
            public void focusGained(java.awt.event.FocusEvent evt) {
                RegisterPasswordFocusGained(evt);
            }
            public void focusLost(java.awt.event.FocusEvent evt) {
                RegisterPasswordFocusLost(evt);
            }
        });
        RegisterPassword.addActionListener(new java.awt.event.ActionListener() {
            public void actionPerformed(java.awt.event.ActionEvent evt) {
                RegisterPasswordActionPerformed(evt);
            }
        });
        jPanel2.add(RegisterPassword, new org.netbeans.lib.awtextra.AbsoluteConstraints(111, 288, 220, 30));

        jSeparator1.setBackground(new java.awt.Color(255, 255, 255));
        jPanel2.add(jSeparator1, new org.netbeans.lib.awtextra.AbsoluteConstraints(99, 258, 232, 10));
        jPanel2.add(jSeparator2, new org.netbeans.lib.awtextra.AbsoluteConstraints(99, 326, 232, 10));

        jLabel2.setIcon(new javax.swing.ImageIcon(getClass().getResource("/image/icons8-lock-32.png"))); // NOI18N
        jLabel2.setText("jLabel1");
        jPanel2.add(jLabel2, new org.netbeans.lib.awtextra.AbsoluteConstraints(60, 288, 33, -1));

        jLabel3.setIcon(new javax.swing.ImageIcon(getClass().getResource("/image/icons8-user-male-windows-11-outline-32.png"))); // NOI18N
        jLabel3.setText("jLabel1");
        jPanel2.add(jLabel3, new org.netbeans.lib.awtextra.AbsoluteConstraints(60, 225, 33, -1));

        EXITBUTTON.setFont(new java.awt.Font("Sylfaen", 1, 18)); // NOI18N
        EXITBUTTON.setForeground(new java.awt.Color(255, 255, 255));
        EXITBUTTON.setText("   X");
        EXITBUTTON.setPreferredSize(new java.awt.Dimension(35, 35));
        EXITBUTTON.addMouseListener(new java.awt.event.MouseAdapter() {
            public void mouseClicked(java.awt.event.MouseEvent evt) {
                EXITBUTTONMouseClicked(evt);
            }
        });
        jPanel2.add(EXITBUTTON, new org.netbeans.lib.awtextra.AbsoluteConstraints(346, 6, 37, -1));

        RegisterButton.setBackground(new java.awt.Color(30, 30, 30));
        RegisterButton.setFont(new java.awt.Font("Segoe UI Variable", 0, 14)); // NOI18N
        RegisterButton.setForeground(new java.awt.Color(255, 255, 255));
        RegisterButton.setText("Register");
        RegisterButton.setBorder(javax.swing.BorderFactory.createBevelBorder(javax.swing.border.BevelBorder.RAISED, java.awt.Color.lightGray, java.awt.Color.lightGray, java.awt.Color.lightGray, java.awt.Color.lightGray));
        RegisterButton.addActionListener(new java.awt.event.ActionListener() {
            public void actionPerformed(java.awt.event.ActionEvent evt) {
                RegisterButtonActionPerformed(evt);
            }
        });
        jPanel2.add(RegisterButton, new org.netbeans.lib.awtextra.AbsoluteConstraints(150, 370, 110, 30));

        LoginPageBack.setBackground(new java.awt.Color(30, 30, 30));
        LoginPageBack.setFont(new java.awt.Font("Segoe UI Variable", 0, 14)); // NOI18N
        LoginPageBack.setForeground(new java.awt.Color(255, 255, 255));
        LoginPageBack.setText("Login");
        LoginPageBack.setBorder(javax.swing.BorderFactory.createBevelBorder(javax.swing.border.BevelBorder.RAISED, java.awt.Color.lightGray, java.awt.Color.lightGray, java.awt.Color.lightGray, java.awt.Color.lightGray));
        LoginPageBack.addActionListener(new java.awt.event.ActionListener() {
            public void actionPerformed(java.awt.event.ActionEvent evt) {
                LoginPageBackActionPerformed(evt);
            }
        });
        jPanel2.add(LoginPageBack, new org.netbeans.lib.awtextra.AbsoluteConstraints(130, 480, 160, 30));

        jLabel6.setFont(new java.awt.Font("Segoe UI Variable", 0, 14)); // NOI18N
        jLabel6.setForeground(new java.awt.Color(255, 255, 255));
        jLabel6.setText("Already with us?");
        jPanel2.add(jLabel6, new org.netbeans.lib.awtextra.AbsoluteConstraints(160, 450, 110, -1));

        RevealPassword.setFont(new java.awt.Font("Segoe UI Variable", 0, 12)); // NOI18N
        RevealPassword.setForeground(new java.awt.Color(255, 255, 255));
        RevealPassword.setText("Show Password");
        RevealPassword.setBorder(null);
        RevealPassword.addActionListener(new java.awt.event.ActionListener() {
            public void actionPerformed(java.awt.event.ActionEvent evt) {
                RevealPasswordActionPerformed(evt);
            }
        });
        jPanel2.add(RevealPassword, new org.netbeans.lib.awtextra.AbsoluteConstraints(240, 340, -1, -1));

        LabelLOGIN.setFont(new java.awt.Font("Yu Gothic UI Semibold", 0, 63)); // NOI18N
        LabelLOGIN.setForeground(new java.awt.Color(255, 255, 255));
        LabelLOGIN.setText("Register");
        jPanel2.add(LabelLOGIN, new org.netbeans.lib.awtextra.AbsoluteConstraints(90, 100, 250, 90));

        jDesktopPane1.setLayer(jPanel1, javax.swing.JLayeredPane.DEFAULT_LAYER);
        jDesktopPane1.setLayer(jPanel2, javax.swing.JLayeredPane.DEFAULT_LAYER);

        javax.swing.GroupLayout jDesktopPane1Layout = new javax.swing.GroupLayout(jDesktopPane1);
        jDesktopPane1.setLayout(jDesktopPane1Layout);
        jDesktopPane1Layout.setHorizontalGroup(
            jDesktopPane1Layout.createParallelGroup(javax.swing.GroupLayout.Alignment.LEADING)
            .addGroup(jDesktopPane1Layout.createSequentialGroup()
                .addContainerGap()
                .addComponent(jPanel1, javax.swing.GroupLayout.PREFERRED_SIZE, 500, javax.swing.GroupLayout.PREFERRED_SIZE)
                .addGap(0, 0, 0)
                .addComponent(jPanel2, javax.swing.GroupLayout.PREFERRED_SIZE, 399, javax.swing.GroupLayout.PREFERRED_SIZE)
                .addContainerGap())
        );
        jDesktopPane1Layout.setVerticalGroup(
            jDesktopPane1Layout.createParallelGroup(javax.swing.GroupLayout.Alignment.LEADING)
            .addGroup(jDesktopPane1Layout.createSequentialGroup()
                .addContainerGap()
                .addGroup(jDesktopPane1Layout.createParallelGroup(javax.swing.GroupLayout.Alignment.LEADING)
                    .addComponent(jPanel1, javax.swing.GroupLayout.DEFAULT_SIZE, javax.swing.GroupLayout.DEFAULT_SIZE, Short.MAX_VALUE)
                    .addComponent(jPanel2, javax.swing.GroupLayout.DEFAULT_SIZE, javax.swing.GroupLayout.DEFAULT_SIZE, Short.MAX_VALUE))
                .addContainerGap())
        );

        javax.swing.GroupLayout layout = new javax.swing.GroupLayout(getContentPane());
        getContentPane().setLayout(layout);
        layout.setHorizontalGroup(
            layout.createParallelGroup(javax.swing.GroupLayout.Alignment.LEADING)
            .addGroup(javax.swing.GroupLayout.Alignment.TRAILING, layout.createSequentialGroup()
                .addGap(0, 0, Short.MAX_VALUE)
                .addComponent(jDesktopPane1, javax.swing.GroupLayout.PREFERRED_SIZE, javax.swing.GroupLayout.DEFAULT_SIZE, javax.swing.GroupLayout.PREFERRED_SIZE))
        );
        layout.setVerticalGroup(
            layout.createParallelGroup(javax.swing.GroupLayout.Alignment.LEADING)
            .addComponent(jDesktopPane1, javax.swing.GroupLayout.Alignment.TRAILING)
        );

        pack();
        setLocationRelativeTo(null);
    }// </editor-fold>//GEN-END:initComponents
 private void saveUserToFile(String username, String password) throws IOException {
    // File path nako
    File file = new File("C:\\Users\\Zequrox\\Documents\\PROJECTS\\DataStruc FINALS\\Library-Book-Return-Tracker\\UserCredentials.txt");
    
    // ENCRYPTION
    int key = 6;
    String encryptedPassword = Encryption(password, key);
    
    
    
    // Create file if doesn't exist
    if (!file.exists()) {
        file.createNewFile();
    }
    
    // Append new user (don't overwrite existing)
    try (PrintWriter writer = new PrintWriter(new FileWriter(file, true))) {
        writer.println(username + ":" + encryptedPassword);
    }
    
    System.out.println("Saved: " + username + ":" + password);
}
 
    private void setupRegisterUsernamePlaceholder() {
    RegisterUsername.setText("Username");
    RegisterUsername.setForeground(java.awt.Color.GRAY);
 }
 
 private void setupRegisterPasswordPlaceholder() {
    RegisterPassword.setText("Password");
    RegisterPassword.setForeground(java.awt.Color.GRAY);
    RegisterPassword.setEchoChar((char)0);
 }
    
    private void EXITBUTTONMouseClicked(java.awt.event.MouseEvent evt) {//GEN-FIRST:event_EXITBUTTONMouseClicked
       System.exit(0); 
    }//GEN-LAST:event_EXITBUTTONMouseClicked

    private void RegisterUsernameFocusGained(java.awt.event.FocusEvent evt) {//GEN-FIRST:event_RegisterUsernameFocusGained
        if (RegisterUsername.getText().equals("Username")) {
        RegisterUsername.setText("");
        RegisterUsername.setForeground(java.awt.Color.WHITE);
        }
    }//GEN-LAST:event_RegisterUsernameFocusGained

    private void RegisterPasswordFocusGained(java.awt.event.FocusEvent evt) {//GEN-FIRST:event_RegisterPasswordFocusGained
        if (RegisterPassword.getText().equals("Password")) {
        RegisterPassword.setText("");
        RegisterPassword.setForeground(java.awt.Color.WHITE);
        }
        if (RevealPassword.isSelected()) {
        RegisterPassword.setEchoChar((char)0);  // Show
    } else {
        RegisterPassword.setEchoChar('*');      // Mask
    }
    }//GEN-LAST:event_RegisterPasswordFocusGained

    private void RegisterButtonActionPerformed(java.awt.event.ActionEvent evt) {//GEN-FIRST:event_RegisterButtonActionPerformed
// Get username and password
    String username = RegisterUsername.getText().trim();
    String password = new String(RegisterPassword.getPassword()).trim();
   
  
    // Validate input
    if (username.isEmpty() || password.isEmpty()) {
        JOptionPane.showMessageDialog(null, "Please enter username and password!", 
                                     "Missing Info", JOptionPane.WARNING_MESSAGE);
        return;
    }
    
    
    if (username.equals("Username") || password.equals("Password")) {
        JOptionPane.showMessageDialog(null, "Please enter real credentials!", 
                                     "Invalid Input", JOptionPane.WARNING_MESSAGE);
        return;
        
        
    
    }
    
        if (password.length() < 8 || password.length() > 16 ) {
            
            JOptionPane.showMessageDialog(null, " Password must be 8 characters min - 16 max ");
            return;
        }
    
    try {
        // Save to users.txt
        saveUserToFile(username, password);
        
        // Success message
        JOptionPane.showMessageDialog(this, "Account created successfully!\nUsername: " + username, 
                                     "Success!", JOptionPane.INFORMATION_MESSAGE);
        
        // Go back to login
        this.setVisible(false);
        new LoginPage().setVisible(true);
        
    } catch (Exception ex) 
    {
        JOptionPane.showMessageDialog(this, "Error saving account: " + ex.getMessage(), 
                                     "Error", JOptionPane.ERROR_MESSAGE);
        logger.log(java.util.logging.Level.SEVERE, "Registration failed", ex);
    }
    }//GEN-LAST:event_RegisterButtonActionPerformed

    private void LoginPageBackActionPerformed(java.awt.event.ActionEvent evt) {//GEN-FIRST:event_LoginPageBackActionPerformed
        this.setVisible(false);
     new LoginPage().setVisible(true);
    }//GEN-LAST:event_LoginPageBackActionPerformed

    private void RevealPasswordActionPerformed(java.awt.event.ActionEvent evt) {//GEN-FIRST:event_RevealPasswordActionPerformed
      if (RevealPassword.isSelected()) {
        RegisterPassword.setEchoChar((char) 0); //                                                      Show actual characters sa password
    } else 
       {
        // Only mask if it's NOT a placeholder
        if (!RegisterPassword.getText().equals("Password")) {
            RegisterPassword.setEchoChar('*'); //                                                          Hide characters sa password
        }
       }
    }//GEN-LAST:event_RevealPasswordActionPerformed

    private void RegisterUsernameFocusLost(java.awt.event.FocusEvent evt) {//GEN-FIRST:event_RegisterUsernameFocusLost
        if (RegisterUsername.getText().isEmpty()) {
        RegisterUsername.setText("Username");
        RegisterUsername.setForeground(java.awt.Color.GRAY);
        }
        
    }//GEN-LAST:event_RegisterUsernameFocusLost

    private void RegisterPasswordFocusLost(java.awt.event.FocusEvent evt) {//GEN-FIRST:event_RegisterPasswordFocusLost
     if (RegisterPassword.getText().isEmpty()) {
        RegisterPassword.setText("Password");
        RegisterPassword.setForeground(java.awt.Color.GRAY);
        RegisterPassword.setEchoChar((char)0);
    }
    }//GEN-LAST:event_RegisterPasswordFocusLost

    private void RegisterPasswordActionPerformed(java.awt.event.ActionEvent evt) {//GEN-FIRST:event_RegisterPasswordActionPerformed
        // TODO add your handling code here:
    }//GEN-LAST:event_RegisterPasswordActionPerformed

    /**
     * @param args the command line arguments
     */
    public static void main(String args[]) {
        /* Set the Nimbus look and feel */
        //<editor-fold defaultstate="collapsed" desc=" Look and feel setting code (optional) ">
        /* If Nimbus (introduced in Java SE 6) is not available, stay with the default look and feel.
         * For details see http://download.oracle.com/javase/tutorial/uiswing/lookandfeel/plaf.html 
         */
        try {
            for (javax.swing.UIManager.LookAndFeelInfo info : javax.swing.UIManager.getInstalledLookAndFeels()) {
                if ("Nimbus".equals(info.getName())) {
                    javax.swing.UIManager.setLookAndFeel(info.getClassName());
                    break;
                }
            }
        } catch (ReflectiveOperationException | javax.swing.UnsupportedLookAndFeelException ex) {
            logger.log(java.util.logging.Level.SEVERE, null, ex);
        }
        //</editor-fold>

        /* Create and display the form */
   java.awt.EventQueue.invokeLater(() -> new RegisterPage().setVisible(true));
    }

    // Variables declaration - do not modify//GEN-BEGIN:variables
    private javax.swing.JLabel EXITBUTTON;
    private javax.swing.JLabel LabelLOGIN;
    private javax.swing.JButton LoginPageBack;
    private javax.swing.JButton RegisterButton;
    private javax.swing.JPasswordField RegisterPassword;
    private javax.swing.JTextField RegisterUsername;
    private javax.swing.JCheckBox RevealPassword;
    private javax.swing.JDesktopPane jDesktopPane1;
    private javax.swing.JLabel jLabel10;
    private javax.swing.JLabel jLabel12;
    private javax.swing.JLabel jLabel13;
    private javax.swing.JLabel jLabel14;
    private javax.swing.JLabel jLabel2;
    private javax.swing.JLabel jLabel3;
    private javax.swing.JLabel jLabel6;
    private javax.swing.JLabel jLabel8;
    private javax.swing.JPanel jPanel1;
    private javax.swing.JPanel jPanel2;
    private javax.swing.JSeparator jSeparator1;
    private javax.swing.JSeparator jSeparator2;
    // End of variables declaration//GEN-END:variables
}
