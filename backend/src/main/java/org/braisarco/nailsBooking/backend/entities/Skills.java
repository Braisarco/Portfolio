package org.braisarco.nailsBooking.backend.entities;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

// Implementa UserDetails directamente para que Spring Security pueda
// usar esta misma entidad como el "usuario autenticado" sin una clase intermedia.
@Entity
@Table(name = "studies")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Skills {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "isImportant")
    private boolean isImportant;

    @ManyToOne
    @JoinColumn(name = "work_experience_id", referencedColumnName = "id")
    private WorkExperience workExperience;

    @ManyToOne
    @JoinColumn(name = "studies_id", referencedColumnName = "id")
    private Studies studies;
}
