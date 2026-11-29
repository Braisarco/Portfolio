package org.braisarco.portfolio.backend.entities;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.braisarco.portfolio.backend.utils.StudyType;

import java.util.Date;

// Implementa UserDetails directamente para que Spring Security pueda
// usar esta misma entidad como el "usuario autenticado" sin una clase intermedia.
@Entity
@Table(name = "studies")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Studies {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 1000, name="institution")
    private String institution;

    @Column(nullable = false, length = 1000, name="name")
    private String name;

    @Column(name="stillActive")
    private boolean stillActive;

    @Column(nullable = false, name="startDate")
    private Date startDate;

    @Column(name="endDate")
    private Date endDate;

    @Column(name="description")
    private String description;

    @Column(name="type")
    @Enumerated(EnumType.STRING)
    private StudyType type;
}
