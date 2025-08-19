import { Entity, PrimaryGeneratedColumn, Column, ManyToMany } from 'typeorm';
import { Document } from './Document';

@Entity('tags')
export class Tag {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  name: string;

  @ManyToMany(() => Document, document => document.tags)
  documents: Document[];
}