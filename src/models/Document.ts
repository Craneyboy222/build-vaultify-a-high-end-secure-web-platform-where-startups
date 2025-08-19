import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, ManyToMany, JoinTable } from 'typeorm';
import { User } from './User';
import { Folder } from './Folder';
import { ShareLink } from './ShareLink';
import { AuditLog } from './AuditLog';
import { Comment } from './Comment';
import { Tag } from './Tag';
import { Metadata } from './Metadata';

@Entity('documents')
export class Document {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  path: string;

  @ManyToOne(() => Folder, folder => folder.documents)
  folder: Folder;

  @OneToMany(() => ShareLink, shareLink => shareLink.document)
  shareLinks: ShareLink[];

  @OneToMany(() => AuditLog, auditLog => auditLog.document)
  auditLogs: AuditLog[];

  @OneToMany(() => Comment, comment => comment.document)
  comments: Comment[];

  @ManyToMany(() => Tag, tag => tag.documents)
  @JoinTable()
  tags: Tag[];

  @OneToOne(() => Metadata, metadata => metadata.document)
  metadata: Metadata;

  @ManyToMany(() => User, user => user.documents)
  users: User[];
}