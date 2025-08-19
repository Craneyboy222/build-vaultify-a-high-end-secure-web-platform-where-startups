import { Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn } from 'typeorm';
import { Document } from './Document';

@Entity('metadata')
export class Metadata {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  key: string;

  @Column()
  value: string;

  @OneToOne(() => Document, document => document.metadata)
  @JoinColumn()
  document: Document;
}