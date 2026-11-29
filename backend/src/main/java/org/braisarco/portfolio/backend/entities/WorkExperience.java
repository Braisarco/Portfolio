package org.braisarco.portfolio.backend.entities;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Date;

// Implementa UserDetails directamente para que Spring Security pueda
// usar esta misma entidad como el "usuario autenticado" sin una clase intermedia.
@Entity
@Table(name = "workExperience")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class WorkExperience {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 1000, name="company")
    private String company;

    @Column(nullable = false, length = 100, name="role")
    private String role;

    @Column(name="stillActive")
    private boolean stillActive;

    @Column(name="description")
    private String description;

    @Column(name = "isImportant")
    private boolean isImportant;

    @Column(nullable = false, name="startDate")
    private Date startDate;

    @Column(name="endDate")
    private Date endDate;
}
