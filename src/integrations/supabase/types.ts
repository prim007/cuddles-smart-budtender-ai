export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      ab_events: {
        Row: {
          created_at: string
          event_name: string
          experiment: string
          id: string
          path: string | null
          properties: NonNullable<Json>
          session_id: string
          user_id: string | null
          variant: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_name: string
          experiment: string
          id?: string
          path?: string | null
          properties?: NonNullable<Json>
          session_id: string
          user_id?: string | null
          variant: string
        }
        Update: {
          created_at?: string
          event_name?: string
          experiment?: string
          id?: string
          path?: string | null
          properties?: NonNullable<Json>
          session_id?: string
          user_id?: string | null
          variant?: string
        }
        Relationships: []
      }
      agent_trace_feedback: {
        Row: {
          created_at: string
          id: string
          notes: string | null
          rating: number
          reviewer_id: string
          session_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          notes?: string | null
          rating: number
          reviewer_id: string
          session_id: string
        }
        Update: {
          created_at?: string
          id?: string
          notes?: string | null
          rating?: number
          reviewer_id?: string
          session_id?: string
        }
        Relationships: []
      }
      agent_traces: {
        Row: {
          agent_role: string
          created_at: string
          error: string | null
          id: string
          latency_ms: number | null
          payload: NonNullable<Json>
          result: Json | null
          session_id: string | null
          step_index: number
          tokens_in: number | null
          tokens_out: number | null
          tool_called: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          agent_role: string
          created_at?: string
          error?: string | null
          id?: string
          latency_ms?: number | null
          payload?: NonNullable<Json>
          result?: Json | null
          session_id?: string | null
          step_index?: number
          tokens_in?: number | null
          tokens_out?: number | null
          tool_called?: string | null
          user_id?: string | null
        }
        Update: {
          agent_role?: string
          created_at?: string
          error?: string | null
          id?: string
          latency_ms?: number | null
          payload?: NonNullable<Json>
          result?: Json | null
          session_id?: string | null
          step_index?: number
          tokens_in?: number | null
          tokens_out?: number | null
          tool_called?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      ai_usage_quota: {
        Row: {
          bucket: string
          count: number
          window_start: string
        }
        ComputedFields: never
        Insert: {
          bucket: string
          count?: number
          window_start: string
        }
        Update: {
          bucket?: string
          count?: number
          window_start?: string
        }
        Relationships: []
      }
      article_submissions: {
        Row: {
          author_email: string
          author_name: string
          created_at: string
          id: string
          status: string
          summary: string
          title: string
        }
        ComputedFields: never
        Insert: {
          author_email: string
          author_name: string
          created_at?: string
          id?: string
          status?: string
          summary: string
          title: string
        }
        Update: {
          author_email?: string
          author_name?: string
          created_at?: string
          id?: string
          status?: string
          summary?: string
          title?: string
        }
        Relationships: []
      }
      audit_log: {
        Row: {
          action: string
          actor_email: string | null
          actor_user_id: string | null
          created_at: string
          id: string
          ip_address: string | null
          metadata: NonNullable<Json>
          target_id: string | null
          target_type: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_email?: string | null
          actor_user_id?: string | null
          created_at?: string
          id?: string
          ip_address?: string | null
          metadata?: NonNullable<Json>
          target_id?: string | null
          target_type?: string | null
          user_agent?: string | null
        }
        Update: {
          action?: string
          actor_email?: string | null
          actor_user_id?: string | null
          created_at?: string
          id?: string
          ip_address?: string | null
          metadata?: NonNullable<Json>
          target_id?: string | null
          target_type?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      blog_posts: {
        Row: {
          author: string
          content: string
          created_at: string
          excerpt: string
          featured_image: string | null
          id: string
          published: boolean | null
          published_at: string | null
          slug: string
          tags: string[] | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author?: string
          content: string
          created_at?: string
          excerpt: string
          featured_image?: string | null
          id?: string
          published?: boolean | null
          published_at?: string | null
          slug: string
          tags?: string[] | null
          title: string
          updated_at?: string
        }
        Update: {
          author?: string
          content?: string
          created_at?: string
          excerpt?: string
          featured_image?: string | null
          id?: string
          published?: boolean | null
          published_at?: string | null
          slug?: string
          tags?: string[] | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      chat_conversations: {
        Row: {
          assistant_message: string
          created_at: string
          id: string
          intent: string | null
          redirect_url: string | null
          session_id: string
          user_message: string
          user_metadata: Json | null
        }
        ComputedFields: never
        Insert: {
          assistant_message: string
          created_at?: string
          id?: string
          intent?: string | null
          redirect_url?: string | null
          session_id: string
          user_message: string
          user_metadata?: Json | null
        }
        Update: {
          assistant_message?: string
          created_at?: string
          id?: string
          intent?: string | null
          redirect_url?: string | null
          session_id?: string
          user_message?: string
          user_metadata?: Json | null
        }
        Relationships: []
      }
      chat_feedback: {
        Row: {
          created_at: string
          feedback_text: string | null
          helpful: boolean | null
          id: string
          session_id: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          feedback_text?: string | null
          helpful?: boolean | null
          id?: string
          session_id: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          feedback_text?: string | null
          helpful?: boolean | null
          id?: string
          session_id?: string
          user_id?: string | null
        }
        Relationships: []
      }
      companion_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          role: string
          room_id: string
          sender_id: string | null
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          role: string
          room_id: string
          sender_id?: string | null
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          role?: string
          room_id?: string
          sender_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "companion_messages_room_id_fkey"
            columns: ["room_id"]
            isOneToOne: false
            referencedRelation: "companion_rooms"
            referencedColumns: ["id"]
          },
        ]
      }
      companion_rooms: {
        Row: {
          created_at: string
          friend_id: string | null
          id: string
          owner_id: string
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          friend_id?: string | null
          id?: string
          owner_id: string
          title: string
        }
        Update: {
          created_at?: string
          friend_id?: string | null
          id?: string
          owner_id?: string
          title?: string
        }
        Relationships: []
      }
      companion_tasks: {
        Row: {
          completed: boolean
          created_at: string
          due_at: string | null
          id: string
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed?: boolean
          created_at?: string
          due_at?: string | null
          id?: string
          title: string
          user_id: string
        }
        Update: {
          completed?: boolean
          created_at?: string
          due_at?: string | null
          id?: string
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      connections: {
        Row: {
          addressee_id: string
          created_at: string
          id: string
          requester_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          addressee_id: string
          created_at?: string
          id?: string
          requester_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          addressee_id?: string
          created_at?: string
          id?: string
          requester_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      delivery_order_items: {
        Row: {
          created_at: string
          id: string
          order_id: string
          quantity: number
          strain_id: string
          strain_name: string
          total_price: number
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          order_id: string
          quantity?: number
          strain_id: string
          strain_name: string
          total_price: number
          unit_price: number
        }
        Update: {
          created_at?: string
          id?: string
          order_id?: string
          quantity?: number
          strain_id?: string
          strain_name?: string
          total_price?: number
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "delivery_order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "delivery_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "delivery_order_items_strain_id_fkey"
            columns: ["strain_id"]
            isOneToOne: false
            referencedRelation: "tenant_strains"
            referencedColumns: ["id"]
          },
        ]
      }
      delivery_orders: {
        Row: {
          created_at: string
          customer_name: string | null
          customer_phone: string | null
          delivery_address: string
          delivery_fee: number
          delivery_lat: number | null
          delivery_lng: number | null
          distance_km: number | null
          driver_notes: string | null
          estimated_delivery_minutes: number | null
          id: string
          status: string
          subtotal: number
          total: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_name?: string | null
          customer_phone?: string | null
          delivery_address: string
          delivery_fee?: number
          delivery_lat?: number | null
          delivery_lng?: number | null
          distance_km?: number | null
          driver_notes?: string | null
          estimated_delivery_minutes?: number | null
          id?: string
          status?: string
          subtotal?: number
          total?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          customer_name?: string | null
          customer_phone?: string | null
          delivery_address?: string
          delivery_fee?: number
          delivery_lat?: number | null
          delivery_lng?: number | null
          distance_km?: number | null
          driver_notes?: string | null
          estimated_delivery_minutes?: number | null
          id?: string
          status?: string
          subtotal?: number
          total?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      demo_requests: {
        Row: {
          company: string
          created_at: string
          current_systems: string | null
          email: string
          id: string
          message: string | null
          name: string
          phone: string | null
          preferred_date: string | null
          status: string
          store_count: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company: string
          created_at?: string
          current_systems?: string | null
          email: string
          id?: string
          message?: string | null
          name: string
          phone?: string | null
          preferred_date?: string | null
          status?: string
          store_count: string
          updated_at?: string
        }
        Update: {
          company?: string
          created_at?: string
          current_systems?: string | null
          email?: string
          id?: string
          message?: string | null
          name?: string
          phone?: string | null
          preferred_date?: string | null
          status?: string
          store_count?: string
          updated_at?: string
        }
        Relationships: []
      }
      email_leads: {
        Row: {
          created_at: string
          email: string
          id: string
          promo_code: string | null
          source: string | null
          subscribed: boolean | null
          used: boolean
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          promo_code?: string | null
          source?: string | null
          subscribed?: boolean | null
          used?: boolean
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          promo_code?: string | null
          source?: string | null
          subscribed?: boolean | null
          used?: boolean
          used_at?: string | null
        }
        Relationships: []
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      image_gateway_state: {
        Row: {
          id: string
          paused: boolean
          reason: string | null
          status: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          paused?: boolean
          reason?: string | null
          status?: number | null
          updated_at?: string
        }
        Update: {
          id?: string
          paused?: boolean
          reason?: string | null
          status?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      internal_hook_secrets: {
        Row: {
          created_at: string
          name: string
          secret: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          name: string
          secret: string
        }
        Update: {
          created_at?: string
          name?: string
          secret?: string
        }
        Relationships: []
      }
      internal_job_secrets: {
        Row: {
          created_at: string
          name: string
          token: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          name: string
          token: string
        }
        Update: {
          created_at?: string
          name?: string
          token?: string
        }
        Relationships: []
      }
      knowledge_documents: {
        Row: {
          category: string
          content: string
          content_hash: string
          created_at: string
          embedding: string | null
          id: string
          source: string | null
          tags: string[]
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category: string
          content: string
          content_hash: string
          created_at?: string
          embedding?: string | null
          id?: string
          source?: string | null
          tags?: string[]
          title: string
          updated_at?: string
        }
        Update: {
          category?: string
          content?: string
          content_hash?: string
          created_at?: string
          embedding?: string | null
          id?: string
          source?: string | null
          tags?: string[]
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      newsletter_subscribers: {
        Row: {
          created_at: string
          email: string
          id: string
          name: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          name?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          name?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      paypal_plans: {
        Row: {
          created_at: string
          env: string
          key: string
          paypal_plan_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          env: string
          key: string
          paypal_plan_id: string
        }
        Update: {
          created_at?: string
          env?: string
          key?: string
          paypal_plan_id?: string
        }
        Relationships: []
      }
      paypal_subscriptions: {
        Row: {
          created_at: string
          id: string
          next_billing_at: string | null
          paypal_subscription_id: string
          plan_key: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          next_billing_at?: string | null
          paypal_subscription_id: string
          plan_key: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          next_billing_at?: string | null
          paypal_subscription_id?: string
          plan_key?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      plant_care_logs: {
        Row: {
          created_at: string
          details: Json | null
          id: string
          log_date: string
          log_type: string
          notes: string | null
          plant_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          details?: Json | null
          id?: string
          log_date?: string
          log_type: string
          notes?: string | null
          plant_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          details?: Json | null
          id?: string
          log_date?: string
          log_type?: string
          notes?: string | null
          plant_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "plant_care_logs_plant_id_fkey"
            columns: ["plant_id"]
            isOneToOne: false
            referencedRelation: "plants"
            referencedColumns: ["id"]
          },
        ]
      }
      plant_environment_logs: {
        Row: {
          created_at: string
          humidity: number | null
          id: string
          light_hours: number | null
          logged_at: string
          notes: string | null
          nutrient_ppm: number | null
          ph_level: number | null
          plant_id: string
          temperature: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          humidity?: number | null
          id?: string
          light_hours?: number | null
          logged_at?: string
          notes?: string | null
          nutrient_ppm?: number | null
          ph_level?: number | null
          plant_id: string
          temperature?: number | null
          user_id: string
        }
        Update: {
          created_at?: string
          humidity?: number | null
          id?: string
          light_hours?: number | null
          logged_at?: string
          notes?: string | null
          nutrient_ppm?: number | null
          ph_level?: number | null
          plant_id?: string
          temperature?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "plant_environment_logs_plant_id_fkey"
            columns: ["plant_id"]
            isOneToOne: false
            referencedRelation: "plants"
            referencedColumns: ["id"]
          },
        ]
      }
      plants: {
        Row: {
          created_at: string
          growth_stage: string
          id: string
          image_url: string | null
          notes: string | null
          plant_name: string
          planted_date: string
          strain_name: string | null
          strain_type: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          growth_stage?: string
          id?: string
          image_url?: string | null
          notes?: string | null
          plant_name: string
          planted_date?: string
          strain_name?: string | null
          strain_type?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          growth_stage?: string
          id?: string
          image_url?: string | null
          notes?: string | null
          plant_name?: string
          planted_date?: string
          strain_name?: string | null
          strain_type?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          discoverable: boolean
          display_name: string
          favourite_strains: string[]
          liked_effects: string[]
          liked_flavours: string[]
          liked_topics: string[]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          discoverable?: boolean
          display_name?: string
          favourite_strains?: string[]
          liked_effects?: string[]
          liked_flavours?: string[]
          liked_topics?: string[]
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          discoverable?: boolean
          display_name?: string
          favourite_strains?: string[]
          liked_effects?: string[]
          liked_flavours?: string[]
          liked_topics?: string[]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      push_preferences: {
        Row: {
          checkin_hour: number
          daily_checkin: boolean
          smoke_break_hours: number | null
          tbreak_alerts: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          checkin_hour?: number
          daily_checkin?: boolean
          smoke_break_hours?: number | null
          tbreak_alerts?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          checkin_hour?: number
          daily_checkin?: boolean
          smoke_break_hours?: number | null
          tbreak_alerts?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      push_sent_log: {
        Row: {
          created_at: string
          dedupe_key: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dedupe_key: string
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          dedupe_key?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      push_subscriptions: {
        Row: {
          auth: string
          created_at: string
          endpoint: string
          id: string
          p256dh: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auth: string
          created_at?: string
          endpoint: string
          id?: string
          p256dh: string
          user_id: string
        }
        Update: {
          auth?: string
          created_at?: string
          endpoint?: string
          id?: string
          p256dh?: string
          user_id?: string
        }
        Relationships: []
      }
      review_votes: {
        Row: {
          created_at: string | null
          id: string
          review_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          review_id: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          review_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "review_votes_review_id_fkey"
            columns: ["review_id"]
            isOneToOne: false
            referencedRelation: "strain_reviews"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "review_votes_review_id_fkey"
            columns: ["review_id"]
            isOneToOne: false
            referencedRelation: "strain_reviews_public"
            referencedColumns: ["id"]
          },
        ]
      }
      shared_items: {
        Row: {
          created_at: string
          id: string
          is_read: boolean
          item_slug: string
          item_title: string
          item_type: string
          note: string | null
          recipient_id: string
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_read?: boolean
          item_slug: string
          item_title: string
          item_type: string
          note?: string | null
          recipient_id: string
          sender_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_read?: boolean
          item_slug?: string
          item_title?: string
          item_type?: string
          note?: string | null
          recipient_id?: string
          sender_id?: string
        }
        Relationships: []
      }
      strain_journal: {
        Row: {
          consumption_method: string | null
          created_at: string
          dosage: string | null
          effects: Json | null
          id: string
          mood_after: number | null
          mood_before: number | null
          notes: string | null
          rating: number | null
          session_date: string
          strain_name: string
          strain_type: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          consumption_method?: string | null
          created_at?: string
          dosage?: string | null
          effects?: Json | null
          id?: string
          mood_after?: number | null
          mood_before?: number | null
          notes?: string | null
          rating?: number | null
          session_date?: string
          strain_name: string
          strain_type?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          consumption_method?: string | null
          created_at?: string
          dosage?: string | null
          effects?: Json | null
          id?: string
          mood_after?: number | null
          mood_before?: number | null
          notes?: string | null
          rating?: number | null
          session_date?: string
          strain_name?: string
          strain_type?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      strain_profiles: {
        Row: {
          best_time_of_day: string | null
          cbd_range: string | null
          created_at: string
          effects: Json | null
          flavors: Json | null
          generated_at: string
          growing_difficulty: string | null
          id: string
          lineage: string | null
          long_description: string | null
          medical_uses: Json | null
          negatives: Json | null
          short_description: string | null
          similar_strains: Json | null
          strain_name: string
          strain_slug: string
          strain_type: string | null
          terpenes: Json | null
          thc_range: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          best_time_of_day?: string | null
          cbd_range?: string | null
          created_at?: string
          effects?: Json | null
          flavors?: Json | null
          generated_at?: string
          growing_difficulty?: string | null
          id?: string
          lineage?: string | null
          long_description?: string | null
          medical_uses?: Json | null
          negatives?: Json | null
          short_description?: string | null
          similar_strains?: Json | null
          strain_name: string
          strain_slug: string
          strain_type?: string | null
          terpenes?: Json | null
          thc_range?: string | null
          updated_at?: string
        }
        Update: {
          best_time_of_day?: string | null
          cbd_range?: string | null
          created_at?: string
          effects?: Json | null
          flavors?: Json | null
          generated_at?: string
          growing_difficulty?: string | null
          id?: string
          lineage?: string | null
          long_description?: string | null
          medical_uses?: Json | null
          negatives?: Json | null
          short_description?: string | null
          similar_strains?: Json | null
          strain_name?: string
          strain_slug?: string
          strain_type?: string | null
          terpenes?: Json | null
          thc_range?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      strain_reviews: {
        Row: {
          cons: string[] | null
          created_at: string
          effects: Json | null
          helpful_count: number | null
          id: string
          pros: string[] | null
          rating: number
          review_text: string
          strain_name: string
          strain_type: string | null
          title: string
          updated_at: string
          user_id: string
          verified_purchase: boolean | null
        }
        ComputedFields: never
        Insert: {
          cons?: string[] | null
          created_at?: string
          effects?: Json | null
          helpful_count?: number | null
          id?: string
          pros?: string[] | null
          rating: number
          review_text: string
          strain_name: string
          strain_type?: string | null
          title: string
          updated_at?: string
          user_id: string
          verified_purchase?: boolean | null
        }
        Update: {
          cons?: string[] | null
          created_at?: string
          effects?: Json | null
          helpful_count?: number | null
          id?: string
          pros?: string[] | null
          rating?: number
          review_text?: string
          strain_name?: string
          strain_type?: string | null
          title?: string
          updated_at?: string
          user_id?: string
          verified_purchase?: boolean | null
        }
        Relationships: []
      }
      strain_scans: {
        Row: {
          confidence_score: number | null
          created_at: string
          id: string
          identified_strain: string | null
          image_url: string | null
          strain_details: Json | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          confidence_score?: number | null
          created_at?: string
          id?: string
          identified_strain?: string | null
          image_url?: string | null
          strain_details?: Json | null
          user_id: string
        }
        Update: {
          confidence_score?: number | null
          created_at?: string
          id?: string
          identified_strain?: string | null
          image_url?: string | null
          strain_details?: Json | null
          user_id?: string
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          amount: number
          cancelled_at: string | null
          created_at: string
          currency: string
          ends_at: string | null
          id: string
          payfast_token: string | null
          payment_id: string | null
          plan: string
          started_at: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          cancelled_at?: string | null
          created_at?: string
          currency?: string
          ends_at?: string | null
          id?: string
          payfast_token?: string | null
          payment_id?: string | null
          plan?: string
          started_at?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          cancelled_at?: string | null
          created_at?: string
          currency?: string
          ends_at?: string | null
          id?: string
          payfast_token?: string | null
          payment_id?: string | null
          plan?: string
          started_at?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      tenant_strains: {
        Row: {
          category: string
          cbd_max: number | null
          cbd_min: number | null
          created_at: string
          embedding: string | null
          id: string
          in_stock: boolean | null
          notes: string | null
          price: number | null
          primary_effect: string | null
          primary_terpene: string | null
          secondary_terpene: string | null
          strain_name: string
          strain_type: string
          tenant_id: string
          thc_max: number | null
          thc_min: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category: string
          cbd_max?: number | null
          cbd_min?: number | null
          created_at?: string
          embedding?: string | null
          id?: string
          in_stock?: boolean | null
          notes?: string | null
          price?: number | null
          primary_effect?: string | null
          primary_terpene?: string | null
          secondary_terpene?: string | null
          strain_name: string
          strain_type?: string
          tenant_id: string
          thc_max?: number | null
          thc_min?: number | null
          updated_at?: string
        }
        Update: {
          category?: string
          cbd_max?: number | null
          cbd_min?: number | null
          created_at?: string
          embedding?: string | null
          id?: string
          in_stock?: boolean | null
          notes?: string | null
          price?: number | null
          primary_effect?: string | null
          primary_terpene?: string | null
          secondary_terpene?: string | null
          strain_name?: string
          strain_type?: string
          tenant_id?: string
          thc_max?: number | null
          thc_min?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tenant_strains_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      tenants: {
        Row: {
          branding_color: string | null
          branding_logo_url: string | null
          business_email: string
          business_name: string
          created_at: string
          embed_key: string
          id: string
          phone: string | null
          plan: string
          plan_price: number
          pos_system: string | null
          status: string
          store_count: number | null
          updated_at: string
          user_id: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          branding_color?: string | null
          branding_logo_url?: string | null
          business_email: string
          business_name: string
          created_at?: string
          embed_key?: string
          id?: string
          phone?: string | null
          plan?: string
          plan_price?: number
          pos_system?: string | null
          status?: string
          store_count?: number | null
          updated_at?: string
          user_id: string
          website?: string | null
        }
        Update: {
          branding_color?: string | null
          branding_logo_url?: string | null
          business_email?: string
          business_name?: string
          created_at?: string
          embed_key?: string
          id?: string
          phone?: string | null
          plan?: string
          plan_price?: number
          pos_system?: string | null
          status?: string
          store_count?: number | null
          updated_at?: string
          user_id?: string
          website?: string | null
        }
        Relationships: []
      }
      tolerance_breaks: {
        Row: {
          created_at: string
          daily_logs: Json | null
          end_date: string | null
          id: string
          motivation_notes: string[] | null
          reason: string | null
          start_date: string
          status: string
          target_days: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          daily_logs?: Json | null
          end_date?: string | null
          id?: string
          motivation_notes?: string[] | null
          reason?: string | null
          start_date?: string
          status?: string
          target_days: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          daily_logs?: Json | null
          end_date?: string | null
          id?: string
          motivation_notes?: string[] | null
          reason?: string | null
          start_date?: string
          status?: string
          target_days?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ui_feedback: {
        Row: {
          created_at: string
          id: string
          ideas: string[]
          note: string | null
          path: string | null
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          ideas?: string[]
          note?: string | null
          path?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          ideas?: string[]
          note?: string | null
          path?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      user_memory: {
        Row: {
          created_at: string
          id: string
          last_recommendations: NonNullable<Json>
          preferences: NonNullable<Json>
          summary: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          last_recommendations?: NonNullable<Json>
          preferences?: NonNullable<Json>
          summary?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          last_recommendations?: NonNullable<Json>
          preferences?: NonNullable<Json>
          summary?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      weekly_featured_strains: {
        Row: {
          created_at: string
          id: string
          strain_slugs: NonNullable<Json>
          week_start: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          strain_slugs?: NonNullable<Json>
          week_start: string
        }
        Update: {
          created_at?: string
          id?: string
          strain_slugs?: NonNullable<Json>
          week_start?: string
        }
        Relationships: []
      }
      widget_topic_events: {
        Row: {
          created_at: string
          id: string
          tenant_id: string
          topics: string[]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          tenant_id: string
          topics?: string[]
        }
        Update: {
          created_at?: string
          id?: string
          tenant_id?: string
          topics?: string[]
        }
        Relationships: [
          {
            foreignKeyName: "widget_topic_events_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      strain_reviews_public: {
        Row: {
          cons: string[] | null
          created_at: string | null
          effects: Json | null
          helpful_count: number | null
          id: string | null
          pros: string[] | null
          rating: number | null
          review_text: string | null
          strain_name: string | null
          strain_type: string | null
          title: string | null
          verified_purchase: boolean | null
        }
        ComputedFields: never
        Insert: {
          cons?: string[] | null
          created_at?: string | null
          effects?: Json | null
          helpful_count?: number | null
          id?: string | null
          pros?: string[] | null
          rating?: number | null
          review_text?: string | null
          strain_name?: string | null
          strain_type?: string | null
          title?: string | null
          verified_purchase?: boolean | null
        }
        Update: {
          cons?: string[] | null
          created_at?: string | null
          effects?: Json | null
          helpful_count?: number | null
          id?: string | null
          pros?: string[] | null
          rating?: number | null
          review_text?: string | null
          strain_name?: string | null
          strain_type?: string | null
          title?: string | null
          verified_purchase?: boolean | null
        }
        Relationships: []
      }
    }
    Functions: {
      are_connected: { Args: { _a: string; _b: string }; Returns: boolean }
      can_access_companion_room: { Args: { p_room: string }; Returns: boolean }
      check_article_rate_limit: { Args: { p_email: string }; Returns: boolean }
      check_chat_rate_limit: {
        Args: { p_session_id: string }
        Returns: boolean
      }
      check_demo_rate_limit: { Args: { p_email: string }; Returns: boolean }
      check_email_rate_limit: { Args: { p_email: string }; Returns: boolean }
      check_newsletter_rate_limit: {
        Args: { p_email: string }
        Returns: boolean
      }
      consume_ai_quota: {
        Args: { p_bucket: string; p_limit: number; p_window_seconds: number }
        Returns: boolean
      }
      get_email_queue_metrics: {
        Args: Record<PropertyKey, never>
        Returns: {
          newest_msg_age_sec: number
          oldest_msg_age_sec: number
          queue_length: number
          queue_name: string
          total_messages: number
        }[]
      }
      get_my_embed_key: { Args: Record<PropertyKey, never>; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      increment_review_helpful: { Args: { p_review_id: string }; Returns: Json }
      is_public_tenant: { Args: { _tenant_id: string }; Returns: boolean }
      log_admin_audit_event: {
        Args: {
          _action: string
          _metadata?: Json
          _target_id?: string
          _target_type?: string
          _user_agent?: string
        }
        Returns: string
      }
      log_audit_event: {
        Args: {
          _action: string
          _ip_address?: string
          _metadata?: Json
          _target_id?: string
          _target_type?: string
          _user_agent?: string
        }
        Returns: string
      }
      match_knowledge: {
        Args: {
          match_count?: number
          min_similarity?: number
          query_embedding: string
        }
        Returns: {
          category: string
          content: string
          id: string
          similarity: number
          source: string
          title: string
        }[]
      }
      match_strains: {
        Args: {
          match_count?: number
          p_tenant_id?: string
          query_embedding: string
        }
        Returns: {
          category: string
          id: string
          price: number
          primary_effect: string
          primary_terpene: string
          similarity: number
          strain_name: string
          strain_type: string
          tenant_id: string
        }[]
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const
