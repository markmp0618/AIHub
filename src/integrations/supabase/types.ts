export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: '13.0.4';
  };
  public: {
    Tables: {
      achievements: {
        Row: {
          badge_color: string | null;
          created_at: string | null;
          description: string | null;
          icon: string | null;
          id: number;
          is_hidden: boolean | null;
          name: string;
          points_reward: number | null;
          requirement_type: string;
          requirement_value: number;
        };
        Insert: {
          badge_color?: string | null;
          created_at?: string | null;
          description?: string | null;
          icon?: string | null;
          id?: number;
          is_hidden?: boolean | null;
          name: string;
          points_reward?: number | null;
          requirement_type: string;
          requirement_value: number;
        };
        Update: {
          badge_color?: string | null;
          created_at?: string | null;
          description?: string | null;
          icon?: string | null;
          id?: number;
          is_hidden?: boolean | null;
          name?: string;
          points_reward?: number | null;
          requirement_type?: string;
          requirement_value?: number;
        };
        Relationships: [];
      };
      admin_users: {
        Row: {
          email: string;
          role: string | null;
        };
        Insert: {
          email: string;
          role?: string | null;
        };
        Update: {
          email?: string;
          role?: string | null;
        };
        Relationships: [];
      };
      ai_models: {
        Row: {
          alternatives: Json | null;
          average_rating: number;
          best_for: string[] | null;
          category_id: number | null;
          community_url: string | null;
          comparison_data: Json | null;
          cons: string[] | null;
          created_at: string;
          description: string | null;
          difficulty_level: string | null;
          features: string[] | null;
          free_tier_note: string | null;
          growth_rate: number | null;
          guide_url: string | null;
          id: number;
          key_features: Json | null;
          learning_curve: string | null;
          limitations: string[] | null;
          logo_url: string | null;
          media_info: Json | null;
          meta_info: Json | null;
          name: string;
          pricing_info: string | null;
          pricing_model: string | null;
          pricing_plans: Json | null;
          privacy_info: Json | null;
          pros: string[] | null;
          provider: string | null;
          rating_count: number;
          recommendations: Json | null;
          search_tags: string[] | null;
          updated_at: string;
          usage_tips: string[] | null;
          use_cases: string[] | null;
          version: string | null;
          website_url: string | null;
        };
        Insert: {
          alternatives?: Json | null;
          average_rating?: number;
          best_for?: string[] | null;
          category_id?: number | null;
          community_url?: string | null;
          comparison_data?: Json | null;
          cons?: string[] | null;
          created_at?: string;
          description?: string | null;
          difficulty_level?: string | null;
          features?: string[] | null;
          free_tier_note?: string | null;
          growth_rate?: number | null;
          guide_url?: string | null;
          id?: never;
          key_features?: Json | null;
          learning_curve?: string | null;
          limitations?: string[] | null;
          logo_url?: string | null;
          media_info?: Json | null;
          meta_info?: Json | null;
          name: string;
          pricing_info?: string | null;
          pricing_model?: string | null;
          pricing_plans?: Json | null;
          privacy_info?: Json | null;
          pros?: string[] | null;
          provider?: string | null;
          rating_count?: number;
          recommendations?: Json | null;
          search_tags?: string[] | null;
          updated_at?: string;
          usage_tips?: string[] | null;
          use_cases?: string[] | null;
          version?: string | null;
          website_url?: string | null;
        };
        Update: {
          alternatives?: Json | null;
          average_rating?: number;
          best_for?: string[] | null;
          category_id?: number | null;
          community_url?: string | null;
          comparison_data?: Json | null;
          cons?: string[] | null;
          created_at?: string;
          description?: string | null;
          difficulty_level?: string | null;
          features?: string[] | null;
          free_tier_note?: string | null;
          growth_rate?: number | null;
          guide_url?: string | null;
          id?: never;
          key_features?: Json | null;
          learning_curve?: string | null;
          limitations?: string[] | null;
          logo_url?: string | null;
          media_info?: Json | null;
          meta_info?: Json | null;
          name?: string;
          pricing_info?: string | null;
          pricing_model?: string | null;
          pricing_plans?: Json | null;
          privacy_info?: Json | null;
          pros?: string[] | null;
          provider?: string | null;
          rating_count?: number;
          recommendations?: Json | null;
          search_tags?: string[] | null;
          updated_at?: string;
          usage_tips?: string[] | null;
          use_cases?: string[] | null;
          version?: string | null;
          website_url?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'ai_models_category_id_fkey';
            columns: ['category_id'];
            isOneToOne: false;
            referencedRelation: 'categories';
            referencedColumns: ['id'];
          },
        ];
      };
      aihub_embeddings: {
        Row: {
          content_id: string;
          content_text: string;
          created_at: string | null;
          embedding: string | null;
          id: string;
          item_type: string | null;
        };
        Insert: {
          content_id: string;
          content_text: string;
          created_at?: string | null;
          embedding?: string | null;
          id?: string;
          item_type?: string | null;
        };
        Update: {
          content_id?: string;
          content_text?: string;
          created_at?: string | null;
          embedding?: string | null;
          id?: string;
          item_type?: string | null;
        };
        Relationships: [];
      };
      bookmark_folders: {
        Row: {
          created_at: string;
          id: number;
          name: string;
          user_id: string;
        };
        Insert: {
          created_at?: string;
          id?: number;
          name: string;
          user_id: string;
        };
        Update: {
          created_at?: string;
          id?: number;
          name?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      categories: {
        Row: {
          created_at: string;
          description: string | null;
          id: number;
          name: string;
        };
        Insert: {
          created_at?: string;
          description?: string | null;
          id?: never;
          name: string;
        };
        Update: {
          created_at?: string;
          description?: string | null;
          id?: never;
          name?: string;
        };
        Relationships: [];
      };
      comment_reports: {
        Row: {
          comment_id: number;
          created_at: string | null;
          description: string | null;
          id: number;
          reason: string;
          reporter_id: string;
          status: string | null;
          updated_at: string | null;
        };
        Insert: {
          comment_id: number;
          created_at?: string | null;
          description?: string | null;
          id?: number;
          reason: string;
          reporter_id: string;
          status?: string | null;
          updated_at?: string | null;
        };
        Update: {
          comment_id?: number;
          created_at?: string | null;
          description?: string | null;
          id?: number;
          reason?: string;
          reporter_id?: string;
          status?: string | null;
          updated_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'comment_reports_comment_id_fkey';
            columns: ['comment_id'];
            isOneToOne: false;
            referencedRelation: 'comments';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'comment_reports_reporter_id_fkey';
            columns: ['reporter_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      comment_votes: {
        Row: {
          comment_id: number;
          created_at: string | null;
          id: number;
          updated_at: string | null;
          user_id: string;
          vote_type: number;
        };
        Insert: {
          comment_id: number;
          created_at?: string | null;
          id?: number;
          updated_at?: string | null;
          user_id: string;
          vote_type: number;
        };
        Update: {
          comment_id?: number;
          created_at?: string | null;
          id?: number;
          updated_at?: string | null;
          user_id?: string;
          vote_type?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'comment_votes_comment_id_fkey';
            columns: ['comment_id'];
            isOneToOne: false;
            referencedRelation: 'comments';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'comment_votes_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      comments: {
        Row: {
          author_id: string;
          content: string | null;
          created_at: string;
          downvotes_count: number | null;
          edited_at: string | null;
          id: number;
          images: string[] | null;
          is_accepted: boolean | null;
          is_deleted: boolean | null;
          is_edited: boolean | null;
          parent_comment_id: number | null;
          post_id: number;
          updated_at: string;
          upvotes_count: number | null;
        };
        Insert: {
          author_id: string;
          content?: string | null;
          created_at?: string;
          downvotes_count?: number | null;
          edited_at?: string | null;
          id?: never;
          images?: string[] | null;
          is_accepted?: boolean | null;
          is_deleted?: boolean | null;
          is_edited?: boolean | null;
          parent_comment_id?: number | null;
          post_id: number;
          updated_at?: string;
          upvotes_count?: number | null;
        };
        Update: {
          author_id?: string;
          content?: string | null;
          created_at?: string;
          downvotes_count?: number | null;
          edited_at?: string | null;
          id?: never;
          images?: string[] | null;
          is_accepted?: boolean | null;
          is_deleted?: boolean | null;
          is_edited?: boolean | null;
          parent_comment_id?: number | null;
          post_id?: number;
          updated_at?: string;
          upvotes_count?: number | null;
        };
        Relationships: [
          {
            foreignKeyName: 'comments_author_id_fkey';
            columns: ['author_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'comments_parent_comment_id_fkey';
            columns: ['parent_comment_id'];
            isOneToOne: false;
            referencedRelation: 'comments';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'comments_post_id_fkey';
            columns: ['post_id'];
            isOneToOne: false;
            referencedRelation: 'posts';
            referencedColumns: ['id'];
          },
        ];
      };
      community_sections: {
        Row: {
          color: string | null;
          created_at: string | null;
          description: string | null;
          icon: string | null;
          id: number;
          name: string;
          updated_at: string | null;
        };
        Insert: {
          color?: string | null;
          created_at?: string | null;
          description?: string | null;
          icon?: string | null;
          id?: number;
          name: string;
          updated_at?: string | null;
        };
        Update: {
          color?: string | null;
          created_at?: string | null;
          description?: string | null;
          icon?: string | null;
          id?: number;
          name?: string;
          updated_at?: string | null;
        };
        Relationships: [];
      };
      content_submissions: {
        Row: {
          admin_notes: string | null;
          content: Json;
          created_at: string | null;
          id: string;
          images: string[] | null;
          reviewed_at: string | null;
          status: string;
          submitted_at: string | null;
          title: string;
          type: string;
          updated_at: string | null;
          user_id: string;
        };
        Insert: {
          admin_notes?: string | null;
          content?: Json;
          created_at?: string | null;
          id?: string;
          images?: string[] | null;
          reviewed_at?: string | null;
          status?: string;
          submitted_at?: string | null;
          title: string;
          type: string;
          updated_at?: string | null;
          user_id: string;
        };
        Update: {
          admin_notes?: string | null;
          content?: Json;
          created_at?: string | null;
          id?: string;
          images?: string[] | null;
          reviewed_at?: string | null;
          status?: string;
          submitted_at?: string | null;
          title?: string;
          type?: string;
          updated_at?: string | null;
          user_id?: string;
        };
        Relationships: [];
      };
      creator_earnings: {
        Row: {
          created_at: string | null;
          creator_amount: number;
          creator_id: string;
          id: string;
          platform_amount: number;
          purchase_id: string;
          status: string | null;
          total_amount: number;
        };
        Insert: {
          created_at?: string | null;
          creator_amount: number;
          creator_id: string;
          id?: string;
          platform_amount: number;
          purchase_id: string;
          status?: string | null;
          total_amount: number;
        };
        Update: {
          created_at?: string | null;
          creator_amount?: number;
          creator_id?: string;
          id?: string;
          platform_amount?: number;
          purchase_id?: string;
          status?: string | null;
          total_amount?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'creator_earnings_purchase_id_fkey';
            columns: ['purchase_id'];
            isOneToOne: false;
            referencedRelation: 'purchases';
            referencedColumns: ['id'];
          },
        ];
      };
      feedbacks: {
        Row: {
          category: string | null;
          created_at: string;
          email: string | null;
          entity_id: string | null;
          entity_type: string | null;
          id: string;
          message: string | null;
          metadata: Json | null;
          page_url: string | null;
          rating: number | null;
          step_id: string | null;
          trigger: string;
          user_id: string | null;
        };
        Insert: {
          category?: string | null;
          created_at?: string;
          email?: string | null;
          entity_id?: string | null;
          entity_type?: string | null;
          id?: string;
          message?: string | null;
          metadata?: Json | null;
          page_url?: string | null;
          rating?: number | null;
          step_id?: string | null;
          trigger: string;
          user_id?: string | null;
        };
        Update: {
          category?: string | null;
          created_at?: string;
          email?: string | null;
          entity_id?: string | null;
          entity_type?: string | null;
          id?: string;
          message?: string | null;
          metadata?: Json | null;
          page_url?: string | null;
          rating?: number | null;
          step_id?: string | null;
          trigger?: string;
          user_id?: string | null;
        };
        Relationships: [];
      };
      guide_bookmarks: {
        Row: {
          created_at: string;
          folder_id: number | null;
          guide_id: number;
          id: number;
          user_id: string;
        };
        Insert: {
          created_at?: string;
          folder_id?: number | null;
          guide_id: number;
          id?: number;
          user_id: string;
        };
        Update: {
          created_at?: string;
          folder_id?: number | null;
          guide_id?: number;
          id?: number;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'guide_bookmarks_folder_id_fkey';
            columns: ['folder_id'];
            isOneToOne: false;
            referencedRelation: 'guide_folders';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'guide_bookmarks_guide_id_fkey';
            columns: ['guide_id'];
            isOneToOne: false;
            referencedRelation: 'guides';
            referencedColumns: ['id'];
          },
        ];
      };
      guide_categories: {
        Row: {
          category_id: number;
          created_at: string | null;
          guide_id: number;
          id: number;
          is_primary: boolean | null;
        };
        Insert: {
          category_id: number;
          created_at?: string | null;
          guide_id: number;
          id?: number;
          is_primary?: boolean | null;
        };
        Update: {
          category_id?: number;
          created_at?: string | null;
          guide_id?: number;
          id?: number;
          is_primary?: boolean | null;
        };
        Relationships: [
          {
            foreignKeyName: 'guide_categories_category_id_fkey';
            columns: ['category_id'];
            isOneToOne: false;
            referencedRelation: 'categories';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'guide_categories_guide_id_fkey';
            columns: ['guide_id'];
            isOneToOne: false;
            referencedRelation: 'guides';
            referencedColumns: ['id'];
          },
        ];
      };
      guide_folders: {
        Row: {
          created_at: string;
          id: number;
          name: string;
          user_id: string;
        };
        Insert: {
          created_at?: string;
          id?: number;
          name: string;
          user_id: string;
        };
        Update: {
          created_at?: string;
          id?: number;
          name?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      guide_progress: {
        Row: {
          completed: boolean | null;
          completed_at: string | null;
          created_at: string | null;
          guide_id: number;
          id: number;
          step_id: number;
          updated_at: string | null;
          user_id: string;
          workbook_data: Json | null;
        };
        Insert: {
          completed?: boolean | null;
          completed_at?: string | null;
          created_at?: string | null;
          guide_id: number;
          id?: number;
          step_id: number;
          updated_at?: string | null;
          user_id: string;
          workbook_data?: Json | null;
        };
        Update: {
          completed?: boolean | null;
          completed_at?: string | null;
          created_at?: string | null;
          guide_id?: number;
          id?: number;
          step_id?: number;
          updated_at?: string | null;
          user_id?: string;
          workbook_data?: Json | null;
        };
        Relationships: [
          {
            foreignKeyName: 'guide_progress_guide_id_fkey';
            columns: ['guide_id'];
            isOneToOne: false;
            referencedRelation: 'guides';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'guide_progress_step_id_fkey';
            columns: ['step_id'];
            isOneToOne: false;
            referencedRelation: 'guide_steps';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'guide_progress_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      guide_prompts: {
        Row: {
          created_at: string | null;
          id: number;
          label: string;
          prompt_order: number;
          provider: string | null;
          step_id: number;
          text: string;
        };
        Insert: {
          created_at?: string | null;
          id?: number;
          label: string;
          prompt_order: number;
          provider?: string | null;
          step_id: number;
          text: string;
        };
        Update: {
          created_at?: string | null;
          id?: number;
          label?: string;
          prompt_order?: number;
          provider?: string | null;
          step_id?: number;
          text?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'guide_prompts_step_id_fkey';
            columns: ['step_id'];
            isOneToOne: false;
            referencedRelation: 'guide_steps';
            referencedColumns: ['id'];
          },
        ];
      };
      guide_scenarios: {
        Row: {
          created_at: string | null;
          goal: string | null;
          guide_id: number;
          id: number;
          result: string | null;
          scenario_order: number;
          situation: string | null;
          title: string;
          updated_at: string | null;
        };
        Insert: {
          created_at?: string | null;
          goal?: string | null;
          guide_id: number;
          id?: number;
          result?: string | null;
          scenario_order: number;
          situation?: string | null;
          title: string;
          updated_at?: string | null;
        };
        Update: {
          created_at?: string | null;
          goal?: string | null;
          guide_id?: number;
          id?: number;
          result?: string | null;
          scenario_order?: number;
          situation?: string | null;
          title?: string;
          updated_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'guide_scenarios_guide_id_fkey';
            columns: ['guide_id'];
            isOneToOne: false;
            referencedRelation: 'guides';
            referencedColumns: ['id'];
          },
        ];
      };
      guide_sections: {
        Row: {
          content: string | null;
          created_at: string | null;
          data: Json | null;
          guide_id: number;
          id: number;
          section_order: number;
          section_type: string;
          title: string | null;
          updated_at: string | null;
        };
        Insert: {
          content?: string | null;
          created_at?: string | null;
          data?: Json | null;
          guide_id: number;
          id?: number;
          section_order: number;
          section_type: string;
          title?: string | null;
          updated_at?: string | null;
        };
        Update: {
          content?: string | null;
          created_at?: string | null;
          data?: Json | null;
          guide_id?: number;
          id?: number;
          section_order?: number;
          section_type?: string;
          title?: string | null;
          updated_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'guide_sections_guide_id_fkey';
            columns: ['guide_id'];
            isOneToOne: false;
            referencedRelation: 'guides';
            referencedColumns: ['id'];
          },
        ];
      };
      guide_steps: {
        Row: {
          checklist: string | null;
          content: string | null;
          created_at: string | null;
          done_when: string | null;
          goal: string | null;
          guide_id: number;
          id: number;
          parent_step_id: number | null;
          section_type: string | null;
          step_order: number;
          summary: string | null;
          tips: string | null;
          title: string;
          updated_at: string | null;
          why_matters: string | null;
        };
        Insert: {
          checklist?: string | null;
          content?: string | null;
          created_at?: string | null;
          done_when?: string | null;
          goal?: string | null;
          guide_id: number;
          id?: number;
          parent_step_id?: number | null;
          section_type?: string | null;
          step_order: number;
          summary?: string | null;
          tips?: string | null;
          title: string;
          updated_at?: string | null;
          why_matters?: string | null;
        };
        Update: {
          checklist?: string | null;
          content?: string | null;
          created_at?: string | null;
          done_when?: string | null;
          goal?: string | null;
          guide_id?: number;
          id?: number;
          parent_step_id?: number | null;
          section_type?: string | null;
          step_order?: number;
          summary?: string | null;
          tips?: string | null;
          title?: string;
          updated_at?: string | null;
          why_matters?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'guide_steps_guide_id_fkey';
            columns: ['guide_id'];
            isOneToOne: false;
            referencedRelation: 'guides';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'guide_steps_parent_step_id_fkey';
            columns: ['parent_step_id'];
            isOneToOne: false;
            referencedRelation: 'guide_steps';
            referencedColumns: ['id'];
          },
        ];
      };
      guide_submissions: {
        Row: {
          admin_notes: string | null;
          category: string | null;
          created_at: string | null;
          guide_data: Json;
          id: string;
          original_guide_id: string | null;
          rejection_reason: string | null;
          reviewed_at: string | null;
          reviewed_by: string | null;
          status: string | null;
          submission_type: string | null;
          submitted_at: string | null;
          title: string | null;
          updated_at: string | null;
          user_id: string;
        };
        Insert: {
          admin_notes?: string | null;
          category?: string | null;
          created_at?: string | null;
          guide_data: Json;
          id?: string;
          original_guide_id?: string | null;
          rejection_reason?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          status?: string | null;
          submission_type?: string | null;
          submitted_at?: string | null;
          title?: string | null;
          updated_at?: string | null;
          user_id: string;
        };
        Update: {
          admin_notes?: string | null;
          category?: string | null;
          created_at?: string | null;
          guide_data?: Json;
          id?: string;
          original_guide_id?: string | null;
          rejection_reason?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          status?: string | null;
          submission_type?: string | null;
          submitted_at?: string | null;
          title?: string | null;
          updated_at?: string | null;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'guide_submissions_reviewed_by_fkey';
            columns: ['reviewed_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'guide_submissions_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      guide_workbook_fields: {
        Row: {
          created_at: string | null;
          field_key: string;
          field_order: number;
          field_type: string;
          id: number;
          label: string;
          placeholder: string | null;
          step_id: number;
        };
        Insert: {
          created_at?: string | null;
          field_key: string;
          field_order: number;
          field_type: string;
          id?: number;
          label: string;
          placeholder?: string | null;
          step_id: number;
        };
        Update: {
          created_at?: string | null;
          field_key?: string;
          field_order?: number;
          field_type?: string;
          id?: number;
          label?: string;
          placeholder?: string | null;
          step_id?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'guide_workbook_fields_step_id_fkey';
            columns: ['step_id'];
            isOneToOne: false;
            referencedRelation: 'guide_steps';
            referencedColumns: ['id'];
          },
        ];
      };
      guides: {
        Row: {
          ai_model_id: number;
          author_id: string | null;
          category_id: number | null;
          content: string | null;
          core_principles: Json | null;
          created_at: string;
          description: string | null;
          difficulty: string | null;
          difficulty_level: string | null;
          estimated_time: string | null;
          id: number;
          image_url: string | null;
          key_points: string[] | null;
          level: string | null;
          one_line_summary: string | null;
          platform: string | null;
          pricing_info: string | null;
          requirements: Json | null;
          tags: string[] | null;
          target_audience: string | null;
          title: string;
          updated_at: string;
          view_count: number | null;
          writing_purpose: string | null;
        };
        Insert: {
          ai_model_id: number;
          author_id?: string | null;
          category_id?: number | null;
          content?: string | null;
          core_principles?: Json | null;
          created_at?: string;
          description?: string | null;
          difficulty?: string | null;
          difficulty_level?: string | null;
          estimated_time?: string | null;
          id?: never;
          image_url?: string | null;
          key_points?: string[] | null;
          level?: string | null;
          one_line_summary?: string | null;
          platform?: string | null;
          pricing_info?: string | null;
          requirements?: Json | null;
          tags?: string[] | null;
          target_audience?: string | null;
          title: string;
          updated_at?: string;
          view_count?: number | null;
          writing_purpose?: string | null;
        };
        Update: {
          ai_model_id?: number;
          author_id?: string | null;
          category_id?: number | null;
          content?: string | null;
          core_principles?: Json | null;
          created_at?: string;
          description?: string | null;
          difficulty?: string | null;
          difficulty_level?: string | null;
          estimated_time?: string | null;
          id?: never;
          image_url?: string | null;
          key_points?: string[] | null;
          level?: string | null;
          one_line_summary?: string | null;
          platform?: string | null;
          pricing_info?: string | null;
          requirements?: Json | null;
          tags?: string[] | null;
          target_audience?: string | null;
          title?: string;
          updated_at?: string;
          view_count?: number | null;
          writing_purpose?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'guides_ai_model_id_fkey';
            columns: ['ai_model_id'];
            isOneToOne: false;
            referencedRelation: 'ai_models';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'guides_author_id_fkey';
            columns: ['author_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'guides_category_id_fkey';
            columns: ['category_id'];
            isOneToOne: false;
            referencedRelation: 'categories';
            referencedColumns: ['id'];
          },
        ];
      };
      level_config: {
        Row: {
          badge_color: string | null;
          created_at: string | null;
          icon: string | null;
          id: number;
          level: number;
          min_experience: number;
          title: string;
        };
        Insert: {
          badge_color?: string | null;
          created_at?: string | null;
          icon?: string | null;
          id?: number;
          level: number;
          min_experience: number;
          title: string;
        };
        Update: {
          badge_color?: string | null;
          created_at?: string | null;
          icon?: string | null;
          id?: number;
          level?: number;
          min_experience?: number;
          title?: string;
        };
        Relationships: [];
      };
      mentions: {
        Row: {
          comment_id: number | null;
          created_at: string | null;
          id: number;
          mentioned_id: string;
          mentioner_id: string;
          post_id: number | null;
        };
        Insert: {
          comment_id?: number | null;
          created_at?: string | null;
          id?: number;
          mentioned_id: string;
          mentioner_id: string;
          post_id?: number | null;
        };
        Update: {
          comment_id?: number | null;
          created_at?: string | null;
          id?: number;
          mentioned_id?: string;
          mentioner_id?: string;
          post_id?: number | null;
        };
        Relationships: [
          {
            foreignKeyName: 'mentions_comment_id_fkey';
            columns: ['comment_id'];
            isOneToOne: false;
            referencedRelation: 'comments';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'mentions_mentioned_id_fkey';
            columns: ['mentioned_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'mentions_mentioner_id_fkey';
            columns: ['mentioner_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'mentions_post_id_fkey';
            columns: ['post_id'];
            isOneToOne: false;
            referencedRelation: 'posts';
            referencedColumns: ['id'];
          },
        ];
      };
      notifications: {
        Row: {
          created_at: string | null;
          id: number;
          is_read: boolean | null;
          mention_id: number | null;
          message: string | null;
          target_id: number | null;
          target_type: string | null;
          title: string;
          type: string;
          user_id: string;
        };
        Insert: {
          created_at?: string | null;
          id?: number;
          is_read?: boolean | null;
          mention_id?: number | null;
          message?: string | null;
          target_id?: number | null;
          target_type?: string | null;
          title: string;
          type: string;
          user_id: string;
        };
        Update: {
          created_at?: string | null;
          id?: number;
          is_read?: boolean | null;
          mention_id?: number | null;
          message?: string | null;
          target_id?: number | null;
          target_type?: string | null;
          title?: string;
          type?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'notifications_mention_id_fkey';
            columns: ['mention_id'];
            isOneToOne: false;
            referencedRelation: 'mentions';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'notifications_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      payment_intents: {
        Row: {
          amount: number;
          completed_at: string | null;
          created_at: string | null;
          expires_at: string | null;
          id: string;
          item_id: string;
          item_type: string;
          metadata: Json | null;
          order_id: string;
          status: string | null;
          user_id: string;
        };
        Insert: {
          amount: number;
          completed_at?: string | null;
          created_at?: string | null;
          expires_at?: string | null;
          id?: string;
          item_id: string;
          item_type: string;
          metadata?: Json | null;
          order_id: string;
          status?: string | null;
          user_id: string;
        };
        Update: {
          amount?: number;
          completed_at?: string | null;
          created_at?: string | null;
          expires_at?: string | null;
          id?: string;
          item_id?: string;
          item_type?: string;
          metadata?: Json | null;
          order_id?: string;
          status?: string | null;
          user_id?: string;
        };
        Relationships: [];
      };
      point_history: {
        Row: {
          action_type: string;
          created_at: string | null;
          description: string | null;
          id: number;
          points: number;
          target_id: number | null;
          target_type: string | null;
          user_id: string;
        };
        Insert: {
          action_type: string;
          created_at?: string | null;
          description?: string | null;
          id?: number;
          points: number;
          target_id?: number | null;
          target_type?: string | null;
          user_id: string;
        };
        Update: {
          action_type?: string;
          created_at?: string | null;
          description?: string | null;
          id?: number;
          points?: number;
          target_id?: number | null;
          target_type?: string | null;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'point_history_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      point_rules: {
        Row: {
          action_type: string;
          created_at: string | null;
          daily_limit: number | null;
          description: string | null;
          id: number;
          is_active: boolean | null;
          points: number;
          updated_at: string | null;
        };
        Insert: {
          action_type: string;
          created_at?: string | null;
          daily_limit?: number | null;
          description?: string | null;
          id?: number;
          is_active?: boolean | null;
          points: number;
          updated_at?: string | null;
        };
        Update: {
          action_type?: string;
          created_at?: string | null;
          daily_limit?: number | null;
          description?: string | null;
          id?: number;
          is_active?: boolean | null;
          points?: number;
          updated_at?: string | null;
        };
        Relationships: [];
      };
      post_bookmarks: {
        Row: {
          created_at: string | null;
          id: number;
          post_id: number;
          user_id: string;
        };
        Insert: {
          created_at?: string | null;
          id?: number;
          post_id: number;
          user_id: string;
        };
        Update: {
          created_at?: string | null;
          id?: number;
          post_id?: number;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'post_bookmarks_post_id_fkey';
            columns: ['post_id'];
            isOneToOne: false;
            referencedRelation: 'posts';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'post_bookmarks_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      post_categories: {
        Row: {
          color: string | null;
          created_at: string | null;
          description: string | null;
          icon: string | null;
          id: number;
          name: string;
          updated_at: string | null;
        };
        Insert: {
          color?: string | null;
          created_at?: string | null;
          description?: string | null;
          icon?: string | null;
          id?: number;
          name: string;
          updated_at?: string | null;
        };
        Update: {
          color?: string | null;
          created_at?: string | null;
          description?: string | null;
          icon?: string | null;
          id?: number;
          name?: string;
          updated_at?: string | null;
        };
        Relationships: [];
      };
      post_reports: {
        Row: {
          created_at: string | null;
          description: string | null;
          id: number;
          post_id: number;
          reason: string;
          reporter_id: string;
          status: string | null;
          updated_at: string | null;
        };
        Insert: {
          created_at?: string | null;
          description?: string | null;
          id?: number;
          post_id: number;
          reason: string;
          reporter_id: string;
          status?: string | null;
          updated_at?: string | null;
        };
        Update: {
          created_at?: string | null;
          description?: string | null;
          id?: number;
          post_id?: number;
          reason?: string;
          reporter_id?: string;
          status?: string | null;
          updated_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'post_reports_post_id_fkey';
            columns: ['post_id'];
            isOneToOne: false;
            referencedRelation: 'posts';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'post_reports_reporter_id_fkey';
            columns: ['reporter_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      post_tags: {
        Row: {
          created_at: string | null;
          id: number;
          post_id: number;
          tag_id: number;
        };
        Insert: {
          created_at?: string | null;
          id?: number;
          post_id: number;
          tag_id: number;
        };
        Update: {
          created_at?: string | null;
          id?: number;
          post_id?: number;
          tag_id?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'post_tags_post_id_fkey';
            columns: ['post_id'];
            isOneToOne: false;
            referencedRelation: 'posts';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'post_tags_tag_id_fkey';
            columns: ['tag_id'];
            isOneToOne: false;
            referencedRelation: 'tags';
            referencedColumns: ['id'];
          },
        ];
      };
      post_views: {
        Row: {
          created_at: string | null;
          id: number;
          ip_address: unknown;
          post_id: number;
          user_agent: string | null;
          user_id: string | null;
        };
        Insert: {
          created_at?: string | null;
          id?: number;
          ip_address?: unknown;
          post_id: number;
          user_agent?: string | null;
          user_id?: string | null;
        };
        Update: {
          created_at?: string | null;
          id?: number;
          ip_address?: unknown;
          post_id?: number;
          user_agent?: string | null;
          user_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'post_views_post_id_fkey';
            columns: ['post_id'];
            isOneToOne: false;
            referencedRelation: 'posts';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'post_views_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      post_votes: {
        Row: {
          created_at: string | null;
          id: number;
          post_id: number;
          updated_at: string | null;
          user_id: string;
          vote_type: number;
        };
        Insert: {
          created_at?: string | null;
          id?: number;
          post_id: number;
          updated_at?: string | null;
          user_id: string;
          vote_type: number;
        };
        Update: {
          created_at?: string | null;
          id?: number;
          post_id?: number;
          updated_at?: string | null;
          user_id?: string;
          vote_type?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'post_votes_post_id_fkey';
            columns: ['post_id'];
            isOneToOne: false;
            referencedRelation: 'posts';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'post_votes_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      posts: {
        Row: {
          accepted_answer_id: number | null;
          author_id: string;
          category_id: number | null;
          comment_count: number | null;
          community_section_id: number | null;
          content: string | null;
          created_at: string;
          downvotes_count: number | null;
          hot_score: number | null;
          id: number;
          images: string[] | null;
          is_locked: boolean | null;
          is_nsfw: boolean | null;
          is_pinned: boolean | null;
          last_activity_at: string | null;
          title: string;
          updated_at: string;
          upvotes_count: number | null;
          view_count: number | null;
        };
        Insert: {
          accepted_answer_id?: number | null;
          author_id: string;
          category_id?: number | null;
          comment_count?: number | null;
          community_section_id?: number | null;
          content?: string | null;
          created_at?: string;
          downvotes_count?: number | null;
          hot_score?: number | null;
          id?: never;
          images?: string[] | null;
          is_locked?: boolean | null;
          is_nsfw?: boolean | null;
          is_pinned?: boolean | null;
          last_activity_at?: string | null;
          title: string;
          updated_at?: string;
          upvotes_count?: number | null;
          view_count?: number | null;
        };
        Update: {
          accepted_answer_id?: number | null;
          author_id?: string;
          category_id?: number | null;
          comment_count?: number | null;
          community_section_id?: number | null;
          content?: string | null;
          created_at?: string;
          downvotes_count?: number | null;
          hot_score?: number | null;
          id?: never;
          images?: string[] | null;
          is_locked?: boolean | null;
          is_nsfw?: boolean | null;
          is_pinned?: boolean | null;
          last_activity_at?: string | null;
          title?: string;
          updated_at?: string;
          upvotes_count?: number | null;
          view_count?: number | null;
        };
        Relationships: [
          {
            foreignKeyName: 'posts_accepted_answer_id_fkey';
            columns: ['accepted_answer_id'];
            isOneToOne: false;
            referencedRelation: 'comments';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'posts_author_id_fkey';
            columns: ['author_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'posts_category_id_fkey';
            columns: ['category_id'];
            isOneToOne: false;
            referencedRelation: 'post_categories';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'posts_community_section_id_fkey';
            columns: ['community_section_id'];
            isOneToOne: false;
            referencedRelation: 'community_sections';
            referencedColumns: ['id'];
          },
        ];
      };
      preset_agents: {
        Row: {
          author: string;
          capabilities: string[] | null;
          created_at: string | null;
          description: string;
          description_en: string | null;
          example_conversation: Json | null;
          example_conversation_en: Json | null;
          example_questions: string[] | null;
          id: string;
          instructions: string[] | null;
          instructions_en: string[] | null;
          one_liner: string;
          platform: string;
          price: number | null;
          related_ai_model_ids: number[] | null;
          requirements: string[] | null;
          tags: string[] | null;
          title: string;
          url: string;
          user_id: string | null;
        };
        Insert: {
          author: string;
          capabilities?: string[] | null;
          created_at?: string | null;
          description: string;
          description_en?: string | null;
          example_conversation?: Json | null;
          example_conversation_en?: Json | null;
          example_questions?: string[] | null;
          id?: string;
          instructions?: string[] | null;
          instructions_en?: string[] | null;
          one_liner: string;
          platform: string;
          price?: number | null;
          related_ai_model_ids?: number[] | null;
          requirements?: string[] | null;
          tags?: string[] | null;
          title: string;
          url: string;
          user_id?: string | null;
        };
        Update: {
          author?: string;
          capabilities?: string[] | null;
          created_at?: string | null;
          description?: string;
          description_en?: string | null;
          example_conversation?: Json | null;
          example_conversation_en?: Json | null;
          example_questions?: string[] | null;
          id?: string;
          instructions?: string[] | null;
          instructions_en?: string[] | null;
          one_liner?: string;
          platform?: string;
          price?: number | null;
          related_ai_model_ids?: number[] | null;
          requirements?: string[] | null;
          tags?: string[] | null;
          title?: string;
          url?: string;
          user_id?: string | null;
        };
        Relationships: [];
      };
      preset_designs: {
        Row: {
          after_image_url: string | null;
          author: string | null;
          created_at: string | null;
          description: string | null;
          id: string;
          image_url: string;
          input_tips: string[] | null;
          one_liner: string;
          params: Json | null;
          price: number | null;
          prompt_text: string | null;
          related_ai_model_ids: number[] | null;
          tags: string[] | null;
          title: string;
          user_id: string | null;
        };
        Insert: {
          after_image_url?: string | null;
          author?: string | null;
          created_at?: string | null;
          description?: string | null;
          id?: string;
          image_url: string;
          input_tips?: string[] | null;
          one_liner: string;
          params?: Json | null;
          price?: number | null;
          prompt_text?: string | null;
          related_ai_model_ids?: number[] | null;
          tags?: string[] | null;
          title: string;
          user_id?: string | null;
        };
        Update: {
          after_image_url?: string | null;
          author?: string | null;
          created_at?: string | null;
          description?: string | null;
          id?: string;
          image_url?: string;
          input_tips?: string[] | null;
          one_liner?: string;
          params?: Json | null;
          price?: number | null;
          prompt_text?: string | null;
          related_ai_model_ids?: number[] | null;
          tags?: string[] | null;
          title?: string;
          user_id?: string | null;
        };
        Relationships: [];
      };
      preset_prompt_templates: {
        Row: {
          author: string | null;
          badges: Json | null;
          compatible_tools: string[] | null;
          created_at: string | null;
          description: string | null;
          difficulty: string | null;
          example_io: Json | null;
          id: string;
          one_liner: string | null;
          price: number | null;
          prompt: string | null;
          prompt_en: string | null;
          related_ai_model_ids: number[] | null;
          tags: string[] | null;
          tips: string[] | null;
          title: string;
          user_id: string | null;
          variables: Json | null;
        };
        Insert: {
          author?: string | null;
          badges?: Json | null;
          compatible_tools?: string[] | null;
          created_at?: string | null;
          description?: string | null;
          difficulty?: string | null;
          example_io?: Json | null;
          id?: string;
          one_liner?: string | null;
          price?: number | null;
          prompt?: string | null;
          prompt_en?: string | null;
          related_ai_model_ids?: number[] | null;
          tags?: string[] | null;
          tips?: string[] | null;
          title: string;
          user_id?: string | null;
          variables?: Json | null;
        };
        Update: {
          author?: string | null;
          badges?: Json | null;
          compatible_tools?: string[] | null;
          created_at?: string | null;
          description?: string | null;
          difficulty?: string | null;
          example_io?: Json | null;
          id?: string;
          one_liner?: string | null;
          price?: number | null;
          prompt?: string | null;
          prompt_en?: string | null;
          related_ai_model_ids?: number[] | null;
          tags?: string[] | null;
          tips?: string[] | null;
          title?: string;
          user_id?: string | null;
          variables?: Json | null;
        };
        Relationships: [];
      };
      preset_templates: {
        Row: {
          author: string | null;
          category: string | null;
          created_at: string | null;
          description: string | null;
          duplicate_url: string | null;
          id: string;
          image_url: string | null;
          includes: string[] | null;
          one_liner: string;
          preview_images: string[] | null;
          preview_url: string | null;
          price: number | null;
          related_ai_model_ids: number[] | null;
          setup_steps: string[] | null;
          tags: string[] | null;
          title: string;
          user_id: string | null;
        };
        Insert: {
          author?: string | null;
          category?: string | null;
          created_at?: string | null;
          description?: string | null;
          duplicate_url?: string | null;
          id?: string;
          image_url?: string | null;
          includes?: string[] | null;
          one_liner: string;
          preview_images?: string[] | null;
          preview_url?: string | null;
          price?: number | null;
          related_ai_model_ids?: number[] | null;
          setup_steps?: string[] | null;
          tags?: string[] | null;
          title: string;
          user_id?: string | null;
        };
        Update: {
          author?: string | null;
          category?: string | null;
          created_at?: string | null;
          description?: string | null;
          duplicate_url?: string | null;
          id?: string;
          image_url?: string | null;
          includes?: string[] | null;
          one_liner?: string;
          preview_images?: string[] | null;
          preview_url?: string | null;
          price?: number | null;
          related_ai_model_ids?: number[] | null;
          setup_steps?: string[] | null;
          tags?: string[] | null;
          title?: string;
          user_id?: string | null;
        };
        Relationships: [];
      };
      preset_workflows: {
        Row: {
          apps: Json | null;
          author: string | null;
          complexity: string | null;
          created_at: string | null;
          description: string;
          diagram_url: string | null;
          download_url: string | null;
          duration: string;
          id: string;
          import_info: string | null;
          one_liner: string;
          platform: string | null;
          price: number | null;
          related_ai_model_ids: number[] | null;
          requirements: string[] | null;
          steps: Json | null;
          title: string;
          user_id: string | null;
          warnings: string[] | null;
        };
        Insert: {
          apps?: Json | null;
          author?: string | null;
          complexity?: string | null;
          created_at?: string | null;
          description: string;
          diagram_url?: string | null;
          download_url?: string | null;
          duration: string;
          id?: string;
          import_info?: string | null;
          one_liner: string;
          platform?: string | null;
          price?: number | null;
          related_ai_model_ids?: number[] | null;
          requirements?: string[] | null;
          steps?: Json | null;
          title: string;
          user_id?: string | null;
          warnings?: string[] | null;
        };
        Update: {
          apps?: Json | null;
          author?: string | null;
          complexity?: string | null;
          created_at?: string | null;
          description?: string;
          diagram_url?: string | null;
          download_url?: string | null;
          duration?: string;
          id?: string;
          import_info?: string | null;
          one_liner?: string;
          platform?: string | null;
          price?: number | null;
          related_ai_model_ids?: number[] | null;
          requirements?: string[] | null;
          steps?: Json | null;
          title?: string;
          user_id?: string | null;
          warnings?: string[] | null;
        };
        Relationships: [];
      };
      presets: {
        Row: {
          author_id: string | null;
          category: string | null;
          created_at: string | null;
          description: string | null;
          detailed_info: Json | null;
          id: string;
          image_url: string | null;
          price: number | null;
          rating: number | null;
          review_count: number | null;
          tags: string[] | null;
          title: string;
        };
        Insert: {
          author_id?: string | null;
          category?: string | null;
          created_at?: string | null;
          description?: string | null;
          detailed_info?: Json | null;
          id?: string;
          image_url?: string | null;
          price?: number | null;
          rating?: number | null;
          review_count?: number | null;
          tags?: string[] | null;
          title: string;
        };
        Update: {
          author_id?: string | null;
          category?: string | null;
          created_at?: string | null;
          description?: string | null;
          detailed_info?: Json | null;
          id?: string;
          image_url?: string | null;
          price?: number | null;
          rating?: number | null;
          review_count?: number | null;
          tags?: string[] | null;
          title?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'presets_author_id_fkey';
            columns: ['author_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      profiles: {
        Row: {
          avatar_url: string | null;
          bio: string | null;
          comment_count: number | null;
          created_at: string;
          creator_rating: number | null;
          creator_tags: string[] | null;
          experience_points: number | null;
          full_name: string | null;
          id: string;
          is_creator: boolean | null;
          is_moderator: boolean | null;
          is_verified: boolean | null;
          last_activity_date: string | null;
          last_comeback_bonus_at: string | null;
          last_seen_at: string | null;
          level: number | null;
          location: string | null;
          points_this_month: number | null;
          points_this_week: number | null;
          post_count: number | null;
          representative_product: string | null;
          reputation: number | null;
          sales_count: number | null;
          streak_days: number | null;
          total_points: number | null;
          updated_at: string;
          username: string;
          website: string | null;
        };
        Insert: {
          avatar_url?: string | null;
          bio?: string | null;
          comment_count?: number | null;
          created_at?: string;
          creator_rating?: number | null;
          creator_tags?: string[] | null;
          experience_points?: number | null;
          full_name?: string | null;
          id: string;
          is_creator?: boolean | null;
          is_moderator?: boolean | null;
          is_verified?: boolean | null;
          last_activity_date?: string | null;
          last_comeback_bonus_at?: string | null;
          last_seen_at?: string | null;
          level?: number | null;
          location?: string | null;
          points_this_month?: number | null;
          points_this_week?: number | null;
          post_count?: number | null;
          representative_product?: string | null;
          reputation?: number | null;
          sales_count?: number | null;
          streak_days?: number | null;
          total_points?: number | null;
          updated_at?: string;
          username: string;
          website?: string | null;
        };
        Update: {
          avatar_url?: string | null;
          bio?: string | null;
          comment_count?: number | null;
          created_at?: string;
          creator_rating?: number | null;
          creator_tags?: string[] | null;
          experience_points?: number | null;
          full_name?: string | null;
          id?: string;
          is_creator?: boolean | null;
          is_moderator?: boolean | null;
          is_verified?: boolean | null;
          last_activity_date?: string | null;
          last_comeback_bonus_at?: string | null;
          last_seen_at?: string | null;
          level?: number | null;
          location?: string | null;
          points_this_month?: number | null;
          points_this_week?: number | null;
          post_count?: number | null;
          representative_product?: string | null;
          reputation?: number | null;
          sales_count?: number | null;
          streak_days?: number | null;
          total_points?: number | null;
          updated_at?: string;
          username?: string;
          website?: string | null;
        };
        Relationships: [];
      };
      prompt_engineering_progress: {
        Row: {
          chapter_id: number;
          completed: boolean | null;
          completed_at: string | null;
          created_at: string | null;
          id: number;
          updated_at: string | null;
          user_id: string;
        };
        Insert: {
          chapter_id: number;
          completed?: boolean | null;
          completed_at?: string | null;
          created_at?: string | null;
          id?: number;
          updated_at?: string | null;
          user_id: string;
        };
        Update: {
          chapter_id?: number;
          completed?: boolean | null;
          completed_at?: string | null;
          created_at?: string | null;
          id?: number;
          updated_at?: string | null;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'prompt_engineering_progress_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      purchases: {
        Row: {
          amount: number;
          created_at: string | null;
          creator_id: string | null;
          currency: string | null;
          id: string;
          is_viewed: boolean | null;
          item_id: string;
          item_type: string;
          order_id: string;
          paid_at: string | null;
          payment_key: string;
          payment_method: string | null;
          raw_response: Json | null;
          status: string;
          updated_at: string | null;
          user_id: string | null;
        };
        Insert: {
          amount: number;
          created_at?: string | null;
          creator_id?: string | null;
          currency?: string | null;
          id?: string;
          is_viewed?: boolean | null;
          item_id: string;
          item_type: string;
          order_id: string;
          paid_at?: string | null;
          payment_key: string;
          payment_method?: string | null;
          raw_response?: Json | null;
          status: string;
          updated_at?: string | null;
          user_id?: string | null;
        };
        Update: {
          amount?: number;
          created_at?: string | null;
          creator_id?: string | null;
          currency?: string | null;
          id?: string;
          is_viewed?: boolean | null;
          item_id?: string;
          item_type?: string;
          order_id?: string;
          paid_at?: string | null;
          payment_key?: string;
          payment_method?: string | null;
          raw_response?: Json | null;
          status?: string;
          updated_at?: string | null;
          user_id?: string | null;
        };
        Relationships: [];
      };
      rate_limit_attempts: {
        Row: {
          attempt_at: string | null;
          created_at: string | null;
          endpoint: string;
          id: string;
          identifier: string;
        };
        Insert: {
          attempt_at?: string | null;
          created_at?: string | null;
          endpoint: string;
          id?: string;
          identifier: string;
        };
        Update: {
          attempt_at?: string | null;
          created_at?: string | null;
          endpoint?: string;
          id?: string;
          identifier?: string;
        };
        Relationships: [];
      };
      ratings: {
        Row: {
          ai_model_id: number;
          created_at: string;
          rating: number;
          review: string | null;
          updated_at: string;
          user_id: string;
        };
        Insert: {
          ai_model_id: number;
          created_at?: string;
          rating: number;
          review?: string | null;
          updated_at?: string;
          user_id: string;
        };
        Update: {
          ai_model_id?: number;
          created_at?: string;
          rating?: number;
          review?: string | null;
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'ratings_ai_model_id_fkey';
            columns: ['ai_model_id'];
            isOneToOne: false;
            referencedRelation: 'ai_models';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'ratings_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      recommendations: {
        Row: {
          ai_model_id: number;
          created_at: string;
          reason: string | null;
          updated_at: string;
          use_case_id: number;
        };
        Insert: {
          ai_model_id: number;
          created_at?: string;
          reason?: string | null;
          updated_at?: string;
          use_case_id: number;
        };
        Update: {
          ai_model_id?: number;
          created_at?: string;
          reason?: string | null;
          updated_at?: string;
          use_case_id?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'recommendations_ai_model_id_fkey';
            columns: ['ai_model_id'];
            isOneToOne: false;
            referencedRelation: 'ai_models';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'recommendations_use_case_id_fkey';
            columns: ['use_case_id'];
            isOneToOne: false;
            referencedRelation: 'use_cases';
            referencedColumns: ['id'];
          },
        ];
      };
      tags: {
        Row: {
          color: string | null;
          created_at: string | null;
          description: string | null;
          id: number;
          name: string;
          updated_at: string | null;
          usage_count: number | null;
        };
        Insert: {
          color?: string | null;
          created_at?: string | null;
          description?: string | null;
          id?: number;
          name: string;
          updated_at?: string | null;
          usage_count?: number | null;
        };
        Update: {
          color?: string | null;
          created_at?: string | null;
          description?: string | null;
          id?: number;
          name?: string;
          updated_at?: string | null;
          usage_count?: number | null;
        };
        Relationships: [];
      };
      tool_bookmarks: {
        Row: {
          ai_model_id: number;
          created_at: string;
          folder_id: number | null;
          id: number;
          user_id: string;
        };
        Insert: {
          ai_model_id: number;
          created_at?: string;
          folder_id?: number | null;
          id?: number;
          user_id: string;
        };
        Update: {
          ai_model_id?: number;
          created_at?: string;
          folder_id?: number | null;
          id?: number;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'tool_bookmarks_ai_model_id_fkey';
            columns: ['ai_model_id'];
            isOneToOne: false;
            referencedRelation: 'ai_models';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'tool_bookmarks_folder_id_fkey';
            columns: ['folder_id'];
            isOneToOne: false;
            referencedRelation: 'bookmark_folders';
            referencedColumns: ['id'];
          },
        ];
      };
      tool_proposals: {
        Row: {
          category_id: number | null;
          created_at: string;
          description: string | null;
          id: number;
          name: string;
          status: string | null;
          user_id: string;
          website_url: string;
        };
        Insert: {
          category_id?: number | null;
          created_at?: string;
          description?: string | null;
          id?: number;
          name: string;
          status?: string | null;
          user_id: string;
          website_url: string;
        };
        Update: {
          category_id?: number | null;
          created_at?: string;
          description?: string | null;
          id?: number;
          name?: string;
          status?: string | null;
          user_id?: string;
          website_url?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'tool_proposals_category_id_fkey';
            columns: ['category_id'];
            isOneToOne: false;
            referencedRelation: 'categories';
            referencedColumns: ['id'];
          },
        ];
      };
      use_case_guides: {
        Row: {
          created_at: string | null;
          guide_id: number | null;
          id: number;
          priority: number | null;
          use_case_id: number | null;
        };
        Insert: {
          created_at?: string | null;
          guide_id?: number | null;
          id?: number;
          priority?: number | null;
          use_case_id?: number | null;
        };
        Update: {
          created_at?: string | null;
          guide_id?: number | null;
          id?: number;
          priority?: number | null;
          use_case_id?: number | null;
        };
        Relationships: [
          {
            foreignKeyName: 'use_case_guides_guide_id_fkey';
            columns: ['guide_id'];
            isOneToOne: false;
            referencedRelation: 'guides';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'use_case_guides_use_case_id_fkey';
            columns: ['use_case_id'];
            isOneToOne: false;
            referencedRelation: 'use_cases';
            referencedColumns: ['id'];
          },
        ];
      };
      use_cases: {
        Row: {
          category_id: number | null;
          created_at: string;
          id: number;
          situation: string;
          summary: string | null;
          updated_at: string;
        };
        Insert: {
          category_id?: number | null;
          created_at?: string;
          id?: never;
          situation: string;
          summary?: string | null;
          updated_at?: string;
        };
        Update: {
          category_id?: number | null;
          created_at?: string;
          id?: never;
          situation?: string;
          summary?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'use_cases_category_id_fkey';
            columns: ['category_id'];
            isOneToOne: false;
            referencedRelation: 'categories';
            referencedColumns: ['id'];
          },
        ];
      };
      user_achievements: {
        Row: {
          achievement_id: number;
          earned_at: string | null;
          id: number;
          user_id: string;
        };
        Insert: {
          achievement_id: number;
          earned_at?: string | null;
          id?: number;
          user_id: string;
        };
        Update: {
          achievement_id?: number;
          earned_at?: string | null;
          id?: number;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'user_achievements_achievement_id_fkey';
            columns: ['achievement_id'];
            isOneToOne: false;
            referencedRelation: 'achievements';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_achievements_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      user_activities: {
        Row: {
          activity_type: string;
          created_at: string | null;
          id: number;
          metadata: Json | null;
          target_id: number;
          target_type: string;
          user_id: string;
        };
        Insert: {
          activity_type: string;
          created_at?: string | null;
          id?: number;
          metadata?: Json | null;
          target_id: number;
          target_type: string;
          user_id: string;
        };
        Update: {
          activity_type?: string;
          created_at?: string | null;
          id?: number;
          metadata?: Json | null;
          target_id?: number;
          target_type?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'user_activities_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      user_follows: {
        Row: {
          created_at: string | null;
          follower_id: string;
          following_id: string;
          id: number;
        };
        Insert: {
          created_at?: string | null;
          follower_id: string;
          following_id: string;
          id?: number;
        };
        Update: {
          created_at?: string | null;
          follower_id?: string;
          following_id?: string;
          id?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'user_follows_follower_id_fkey';
            columns: ['follower_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'user_follows_following_id_fkey';
            columns: ['following_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      webhook_events: {
        Row: {
          amount: number | null;
          created_at: string | null;
          event_type: string;
          id: string;
          needs_review: boolean | null;
          order_id: string;
          payment_key: string | null;
          raw_data: Json | null;
          reviewed_at: string | null;
          reviewed_by: string | null;
          status: string | null;
        };
        Insert: {
          amount?: number | null;
          created_at?: string | null;
          event_type: string;
          id?: string;
          needs_review?: boolean | null;
          order_id: string;
          payment_key?: string | null;
          raw_data?: Json | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          status?: string | null;
        };
        Update: {
          amount?: number | null;
          created_at?: string | null;
          event_type?: string;
          id?: string;
          needs_review?: boolean | null;
          order_id?: string;
          payment_key?: string | null;
          raw_data?: Json | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          status?: string | null;
        };
        Relationships: [];
      };
    };
    Views: {
      aihub_content_catalog_v1: {
        Row: {
          content_text: string | null;
          created_at: string | null;
          description: string | null;
          item_id: string | null;
          item_type: string | null;
          one_liner: string | null;
          platform: string | null;
          price: number | null;
          source_table: string | null;
          tags: string[] | null;
          title: string | null;
          url: string | null;
        };
        Relationships: [];
      };
    };
    Functions: {
      add_guide_to_category: {
        Args: {
          p_category_name: string;
          p_guide_id: number;
          p_is_primary?: boolean;
        };
        Returns: undefined;
      };
      add_points_to_user: {
        Args: {
          p_action_type: string;
          p_description?: string;
          p_points: number;
          p_target_id?: number;
          p_target_type?: string;
          p_user_id: string;
        };
        Returns: boolean;
      };
      aihub_search_content_v1: {
        Args: { limit_n?: number; q: string; types?: string[] };
        Returns: {
          created_at: string;
          description: string;
          item_id: string;
          item_type: string;
          one_liner: string;
          price: number;
          source_table: string;
          tags: string[];
          title: string;
          url: string;
        }[];
      };
      approve_content_submission: {
        Args: { p_admin_notes?: string; p_submission_id: string };
        Returns: Json;
      };
      approve_guide_submission: {
        Args: { submission_id: string };
        Returns: Json;
      };
      calculate_hot_score: {
        Args: {
          p_comment_count: number;
          p_created_at: string;
          p_downvotes: number;
          p_upvotes: number;
          p_view_count: number;
        };
        Returns: number;
      };
      can_accept_answer: {
        Args: { comment_row: Database['public']['Tables']['comments']['Row'] };
        Returns: boolean;
      };
      check_achievements: { Args: { p_user_id: string }; Returns: undefined };
      check_rate_limit: {
        Args: {
          p_endpoint: string;
          p_identifier: string;
          p_max_requests?: number;
          p_window_seconds?: number;
        };
        Returns: Json;
      };
      cleanup_expired_payment_intents: { Args: never; Returns: undefined };
      get_guides_by_category: {
        Args: { p_category_name: string; p_limit?: number };
        Returns: {
          ai_model_logo_url: string;
          ai_model_name: string;
          author_username: string;
          category_name: string;
          created_at: string;
          description: string;
          difficulty_level: string;
          estimated_time: string;
          id: number;
          image_url: string;
          title: string;
        }[];
      };
      get_preset_agent_content: {
        Args: { p_preset_id: string; p_user_id: string };
        Returns: {
          example_conversation: Json;
          example_conversation_en: Json;
          instructions: string;
          instructions_en: string;
        }[];
      };
      get_preset_design_content: {
        Args: { p_preset_id: string; p_user_id: string };
        Returns: {
          input_tips: string[];
          params: Json;
          prompt_text: string;
        }[];
      };
      get_preset_prompt_content:
        | { Args: { p_preset_id: string }; Returns: Json }
        | {
            Args: { p_preset_id: string; p_user_id: string };
            Returns: {
              example_io: Json;
              prompt: string;
              prompt_en: string;
              tips: string[];
              variables: Json;
            }[];
          };
      handle_new_purchase: {
        Args: {
          p_amount: number;
          p_item_id: string;
          p_item_type: string;
          p_order_id: string;
          p_payment_key: string;
          p_payment_method?: string;
          p_raw_response?: Json;
          p_user_id: string;
        };
        Returns: Json;
      };
      recalculate_ai_model_rating:
        | {
            Args: { model_id: number };
            Returns: {
              error: true;
            } & 'Could not choose the best candidate function between: public.recalculate_ai_model_rating(model_id => int8), public.recalculate_ai_model_rating(model_id => int4). Try renaming the parameters or the function itself in the database so function overloading can be resolved';
          }
        | {
            Args: { model_id: number };
            Returns: {
              error: true;
            } & 'Could not choose the best candidate function between: public.recalculate_ai_model_rating(model_id => int8), public.recalculate_ai_model_rating(model_id => int4). Try renaming the parameters or the function itself in the database so function overloading can be resolved';
          };
      reject_content_submission: {
        Args: { p_admin_notes: string; p_submission_id: string };
        Returns: Json;
      };
      reset_monthly_points: { Args: never; Returns: undefined };
      reset_weekly_points: { Args: never; Returns: undefined };
      search_aihub_v2: {
        Args: {
          match_count?: number;
          match_threshold?: number;
          query_embedding: string;
        };
        Returns: {
          description: string;
          id: string;
          item_type: string;
          one_liner: string;
          platform: string;
          similarity: number;
          tags: Json;
          title: string;
          url: string;
        }[];
      };
      search_aihub_vector: {
        Args: {
          match_count?: number;
          match_threshold?: number;
          query_embedding: string;
        };
        Returns: {
          description: string;
          id: string;
          item_type: string;
          one_liner: string;
          platform: string;
          similarity: number;
          tags: Json;
          title: string;
          url: string;
        }[];
      };
      show_limit: { Args: never; Returns: number };
      show_trgm: { Args: { '': string }; Returns: string[] };
      update_all_hot_scores: { Args: never; Returns: number };
      validate_image_url: { Args: { url: string }; Returns: boolean };
      validate_images_array: { Args: { images: string[] }; Returns: boolean };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, 'public'>];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    ? (DefaultSchema['Tables'] & DefaultSchema['Views'])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema['Tables']
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema['Tables']
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema['Enums']
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums']
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums'][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema['Enums']
    ? DefaultSchema['Enums'][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema['CompositeTypes']
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes']
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes'][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema['CompositeTypes']
    ? DefaultSchema['CompositeTypes'][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {},
  },
} as const;
