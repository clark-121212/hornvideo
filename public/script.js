// Upload functionality
const uploadArea = document.getElementById('uploadArea');
const videoInput = document.getElementById('videoInput');
const uploadBtn = document.getElementById('uploadBtn');
const fileInfo = document.getElementById('fileInfo');
const videosList = document.getElementById('videosList');
const uploadProgress = document.getElementById('uploadProgress');
const progressBar = document.getElementById('progress');
const uploadStatus = document.getElementById('uploadStatus');

let selectedFile = null;

// Click to select file
uploadArea.addEventListener('click', () => {
  videoInput.click();
});

// Handle file selection
videoInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (file) {
    handleFileSelect(file);
  }
});

// Drag and drop
uploadArea.addEventListener('dragover', (e) => {
  e.preventDefault();
  uploadArea.classList.add('drag-over');
});

uploadArea.addEventListener('dragleave', () => {
  uploadArea.classList.remove('drag-over');
});

uploadArea.addEventListener('drop', (e) => {
  e.preventDefault();
  uploadArea.classList.remove('drag-over');
  const file = e.dataTransfer.files[0];
  if (file && file.type.startsWith('video/')) {
    handleFileSelect(file);
  } else {
    alert('Please drop a valid video file');
  }
});

function handleFileSelect(file) {
  if (file.size > 150 * 1024 * 1024) {
    alert('File size exceeds 150MB limit');
    return;
  }

  if (!file.type.startsWith('video/')) {
    alert('Please select a video file');
    return;
  }

  selectedFile = file;
  document.getElementById('fileName').textContent = file.name;
  document.getElementById('fileSize').textContent = formatFileSize(file.size);
  fileInfo.style.display = 'block';
  uploadBtn.style.display = 'block';
}

// Upload button
uploadBtn.addEventListener('click', uploadVideo);

function uploadVideo() {
  if (!selectedFile) return;

  const formData = new FormData();
  formData.append('video', selectedFile);

  uploadBtn.style.display = 'none';
  fileInfo.style.display = 'none';
  uploadProgress.style.display = 'block';
  progressBar.style.width = '0%';

  const xhr = new XMLHttpRequest();

  xhr.upload.addEventListener('progress', (e) => {
    if (e.lengthComputable) {
      const percentComplete = (e.loaded / e.total) * 100;
      progressBar.style.width = percentComplete + '%';
      uploadStatus.textContent = `Uploading: ${Math.round(percentComplete)}%`;
    }
  });

  xhr.addEventListener('load', () => {
    if (xhr.status === 200) {
      const response = JSON.parse(xhr.responseText);
      uploadStatus.textContent = 'Upload successful! ✓';
      progressBar.style.width = '100%';
      
      setTimeout(() => {
        uploadProgress.style.display = 'none';
        videoInput.value = '';
        selectedFile = null;
        loadVideos();
      }, 1500);
    } else {
      const error = JSON.parse(xhr.responseText);
      uploadStatus.textContent = `Error: ${error.error}`;
      uploadStatus.style.color = '#f56565';
    }
  });

  xhr.addEventListener('error', () => {
    uploadStatus.textContent = 'Upload failed. Please try again.';
    uploadStatus.style.color = '#f56565';
  });

  xhr.open('POST', '/api/upload');
  xhr.send(formData);
}

// Load videos list
function loadVideos() {
  fetch('/api/videos')
    .then(response => response.json())
    .then(videos => {
      if (videos.length === 0) {
        videosList.innerHTML = '<p class="empty-message">No videos uploaded yet. Upload your first video!</p>';
        return;
      }

      videosList.innerHTML = videos.map(video => `
        <div class="video-card">
          <div class="video-thumbnail">📹</div>
          <div class="video-info">
            <div class="video-title" title="${video.name}">${video.name}</div>
            <div class="video-size">${formatFileSize(video.size)}</div>
            <div class="video-actions">
              <a href="${video.url}" download class="btn btn-secondary">⬇ Download</a>
              <button onclick="deleteVideo('${video.id}')" class="btn btn-danger">🗑 Delete</button>
            </div>
          </div>
        </div>
      `).join('');
    })
    .catch(err => {
      videosList.innerHTML = '<p class="empty-message">Error loading videos</p>';
      console.error('Error:', err);
    });
}

function deleteVideo(videoId) {
  if (confirm('Are you sure you want to delete this video?')) {
    // Note: Delete functionality requires backend endpoint
    // For now, this is just a placeholder
    alert('Delete functionality needs backend implementation');
  }
}

function formatFileSize(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}

// Load videos on page load
document.addEventListener('DOMContentLoaded', loadVideos);
