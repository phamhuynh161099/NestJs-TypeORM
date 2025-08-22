import { Column, Entity, JoinTable, ManyToMany, PrimaryGeneratedColumn } from "typeorm";
import { Permission } from "./permission.entity";
import { Role } from "./role.entity";

@Entity({
    name: "jwt_user"
})
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({
        type: 'varchar',
        length: 50,
        unique: true,
    })
    username: string;

    @Column({
        type: 'varchar',
        length: 50,
    })
    password: string;

    @Column({
        type: 'varchar',
        length: 50,
        unique: true,
    })
    email: string;

    @Column({
        type: 'timestamp',
        default: () => 'CURRENT_TIMESTAMP',
    })
    createAt: Date;
    @Column({
        type: 'timestamp',
        default: () => 'CURRENT_TIMESTAMP',
    })
    updateAt: Date;

    // @ManyToMany(() => Permission)
    // @JoinTable({
    //     name: "jwt_user_permission"
    // })
    // permissions: Permission[];

    @ManyToMany(() => Role)
    @JoinTable({
        name: "jwt_user_role"
    })
    roles: Role[];
}
