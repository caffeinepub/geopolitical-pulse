import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export interface UserProfile {
    name: string;
}
export interface Article {
    id: bigint;
    status: ArticleStatus;
    coverImageUrl: string;
    title: string;
    body: string;
    createdAt: Time;
    tags: Array<string>;
    author: string;
    summary: string;
    updatedAt: Time;
}
export enum ArticleStatus {
    published = "published",
    draft = "draft"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createArticle(article: Article): Promise<bigint>;
    deleteArticle(articleId: bigint): Promise<void>;
    filterPublishedArticlesByTag(tag: string): Promise<Array<Article>>;
    getArticle(articleId: bigint): Promise<Article | null>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    listAllArticles(): Promise<Array<Article>>;
    listPublishedArticles(): Promise<Array<Article>>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateArticle(articleId: bigint, updatedArticle: Article): Promise<void>;
}
