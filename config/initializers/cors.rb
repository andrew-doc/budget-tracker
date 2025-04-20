# Be sure to restart your server when you modify this file.

# This file is used to configure CORS (Cross-Origin Resource Sharing) settings.
# CORS is used to allow or restrict cross-origin HTTP requests to your application.

if Rails.env.development?
  Rails.application.config.middleware.insert_before 0, Rack::Cors do
    allow do
      origins 'http://localhost:5173'
      resource '*', headers: :any, methods: [:get, :post, :patch, :put, :delete, :options]
    end
  end
end