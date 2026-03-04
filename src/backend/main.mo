import Array "mo:core/Array";
import Iter "mo:core/Iter";
import List "mo:core/List";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Int "mo:core/Int";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

// This code is maintained by buildo.market. DO NOT EDIT THIS IMPORT OR THE ACTOR BELOW!
actor {
  // Article Types
  public type ArticleStatus = {
    #published;
    #draft;
  };

  public type Article = {
    id : Nat;
    title : Text;
    summary : Text;
    body : Text;
    author : Text;
    tags : [Text];
    coverImageUrl : Text;
    status : ArticleStatus;
    createdAt : Time.Time;
    updatedAt : Time.Time;
  };

  module Article {
    public func compareByCreatedAt(a1 : Article, a2 : Article) : Order.Order {
      Int.compare(a2.createdAt, a1.createdAt);
    };
  };

  // User Profile Type
  public type UserProfile = {
    name : Text;
  };

  // State
  let articleStore = Map.empty<Nat, Article>();
  var nextArticleId = 1;
  let userProfiles = Map.empty<Principal, UserProfile>();

  // Authorization system
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile Functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Create Article (Admin Only)
  public shared ({ caller }) func createArticle(article : Article) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can create articles");
    };

    let articleId = nextArticleId;
    nextArticleId += 1;

    let newArticle : Article = {
      article with
      id = articleId;
      createdAt = Time.now();
      updatedAt = Time.now();
    };

    articleStore.add(articleId, newArticle);
    articleId;
  };

  // Update Article (Admin Only)
  public shared ({ caller }) func updateArticle(articleId : Nat, updatedArticle : Article) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update articles");
    };

    switch (articleStore.get(articleId)) {
      case (null) { Runtime.trap("Article not found") };
      case (?existingArticle) {
        let newArticle : Article = {
          updatedArticle with
          id = articleId;
          createdAt = existingArticle.createdAt;
          updatedAt = Time.now();
        };
        articleStore.add(articleId, newArticle);
      };
    };
  };

  // Delete Article (Admin Only)
  public shared ({ caller }) func deleteArticle(articleId : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete articles");
    };

    switch (articleStore.get(articleId)) {
      case (null) { Runtime.trap("Article not found") };
      case (?_) {
        articleStore.remove(articleId);
      };
    };
  };

  // Get Article by ID (Public)
  public query ({ caller }) func getArticle(articleId : Nat) : async ?Article {
    articleStore.get(articleId);
  };

  // List All Published Articles (Public)
  public query ({ caller }) func listPublishedArticles() : async [Article] {
    articleStore.values().toArray().filter(
      func(article) {
        switch (article.status) {
          case (#published) { true };
          case (_) { false };
        };
      }
    ).sort(Article.compareByCreatedAt);
  };

  // List All Articles (Admin Only)
  public query ({ caller }) func listAllArticles() : async [Article] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can list all articles");
    };

    articleStore.values().toArray().sort(Article.compareByCreatedAt);
  };

  // Filter Published Articles by Tag (Public)
  public query ({ caller }) func filterPublishedArticlesByTag(tag : Text) : async [Article] {
    articleStore.values().toArray().filter(
      func(article) {
        switch (article.status) {
          case (#published) {
            article.tags.find(
              func(t) { t == tag }
            ) != null;
          };
          case (_) { false };
        };
      }
    ).sort(Article.compareByCreatedAt);
  };
};
