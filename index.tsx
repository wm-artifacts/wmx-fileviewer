// NOTE: This component requires 'react-native' types for development. Install '@types/react-native' as a dev dependency if you see type errors in your IDE.
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Dimensions } from 'react-native';

interface FileViewerProps {
  fileUri?: string;
  fileName?: string;
  fileType?: 'image' | 'text' | 'pdf' | 'video' | 'audio' | 'unknown';
  width?: number;
  height?: number;
  showFileName?: boolean;
  showFileInfo?: boolean;
  onFileLoad?: (fileInfo: any) => void;
  onFileError?: (error: string) => void;
  onFileDownload?: () => void;
  style?: object;
}

interface FileInfo {
  name: string;
  type: string;
  size?: number;
  lastModified?: Date;
}

const FileViewer: React.FC<FileViewerProps> = ({
  fileUri,
  fileName = 'Untitled File',
  fileType = 'unknown',
  width = 300,
  height = 400,
  showFileName = true,
  showFileInfo = true,
  onFileLoad,
  onFileError,
  onFileDownload,
  style = {},
}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fileInfo, setFileInfo] = useState<FileInfo | null>(null);

  const getFileIcon = () => {
    switch (fileType) {
      case 'image':
        return '🖼️';
      case 'text':
        return '📄';
      case 'pdf':
        return '📕';
      case 'video':
        return '🎥';
      case 'audio':
        return '🎵';
      default:
        return '📁';
    }
  };

  const getFileTypeColor = () => {
    switch (fileType) {
      case 'image':
        return '#4CAF50';
      case 'text':
        return '#2196F3';
      case 'pdf':
        return '#F44336';
      case 'video':
        return '#9C27B0';
      case 'audio':
        return '#FF9800';
      default:
        return '#757575';
    }
  };

  const renderFileContent = () => {
    if (error) {
      return (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>❌ {error}</Text>
        </View>
      );
    }

    if (!fileUri) {
      return (
        <View style={styles.noFileContainer}>
          <Text style={styles.noFileText}>📁 No file selected</Text>
        </View>
      );
    }

    switch (fileType) {
      case 'image':
        return (
          <Image
            source={{ uri: fileUri }}
            style={[styles.image, { width, height }]}
            resizeMode="contain"
            onLoad={() => {
              setLoading(false);
              const info: FileInfo = {
                name: fileName,
                type: 'image',
                lastModified: new Date(),
              };
              setFileInfo(info);
              onFileLoad && onFileLoad(info);
            }}
            onError={() => {
              setError('Failed to load image');
              setLoading(false);
              onFileError && onFileError('Failed to load image');
            }}
          />
        );
      
      case 'text':
        return (
          <ScrollView style={[styles.textContainer, { width, height }]}>
            <Text style={styles.textContent}>
              📄 Text file content would be displayed here...
            </Text>
          </ScrollView>
        );
      
      case 'pdf':
        return (
          <View style={[styles.pdfContainer, { width, height }]}>
            <Text style={styles.pdfText}>📕 PDF Viewer</Text>
            <Text style={styles.pdfSubtext}>PDF content would be rendered here</Text>
          </View>
        );
      
      case 'video':
        return (
          <View style={[styles.videoContainer, { width, height }]}>
            <Text style={styles.videoText}>🎥 Video Player</Text>
            <Text style={styles.videoSubtext}>Video content would be played here</Text>
          </View>
        );
      
      case 'audio':
        return (
          <View style={[styles.audioContainer, { width, height }]}>
            <Text style={styles.audioText}>🎵 Audio Player</Text>
            <Text style={styles.audioSubtext}>Audio content would be played here</Text>
          </View>
        );
      
      default:
        return (
          <View style={[styles.unknownContainer, { width, height }]}>
            <Text style={styles.unknownText}>📁 File Viewer</Text>
            <Text style={styles.unknownSubtext}>Unsupported file type</Text>
          </View>
        );
    }
  };

  const renderFileInfo = () => {
    if (!showFileInfo || !fileInfo) return null;

    return (
      <View style={styles.fileInfoContainer}>
        <Text style={styles.fileInfoText}>
          📁 {fileInfo.name}
        </Text>
        <Text style={styles.fileInfoText}>
          📋 Type: {fileInfo.type}
        </Text>
        {fileInfo.lastModified && (
          <Text style={styles.fileInfoText}>
            📅 Modified: {fileInfo.lastModified.toLocaleDateString()}
          </Text>
        )}
      </View>
    );
  };

  return (
    <View style={[styles.container, style]}>
      {showFileName && (
        <View style={styles.fileNameContainer}>
          <Text style={styles.fileIcon}>{getFileIcon()}</Text>
          <Text style={[styles.fileName, { color: getFileTypeColor() }]}>
            {fileName}
          </Text>
        </View>
      )}
      
      <View style={[styles.viewerContainer, { width, height }]}>
        {loading && (
          <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>Loading...</Text>
          </View>
        )}
        
        {renderFileContent()}
      </View>
      
      {renderFileInfo()}
      
      <View style={styles.controls}>
        {onFileDownload && (
          <TouchableOpacity style={styles.button} onPress={onFileDownload}>
            <Text style={styles.buttonText}>📥 Download</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 16,
  },
  fileNameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  fileIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  fileName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  viewerContainer: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#fafafa',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  textContainer: {
    padding: 16,
    backgroundColor: '#fff',
  },
  textContent: {
    fontSize: 14,
    lineHeight: 20,
  },
  pdfContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  pdfText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  pdfSubtext: {
    fontSize: 14,
    color: '#666',
  },
  videoContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
  videoText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  videoSubtext: {
    fontSize: 14,
    color: '#ccc',
  },
  audioContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
  },
  audioText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  audioSubtext: {
    fontSize: 14,
    color: '#666',
  },
  unknownContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  unknownText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  unknownSubtext: {
    fontSize: 14,
    color: '#666',
  },
  errorContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    color: '#f44336',
    textAlign: 'center',
  },
  noFileContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  noFileText: {
    fontSize: 16,
    color: '#666',
  },
  loadingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    zIndex: 1,
  },
  loadingText: {
    fontSize: 16,
    color: '#666',
  },
  fileInfoContainer: {
    marginTop: 12,
    padding: 12,
    backgroundColor: '#f8f9fa',
    borderRadius: 6,
    width: '100%',
  },
  fileInfoText: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  controls: {
    flexDirection: 'row',
    marginTop: 12,
    gap: 8,
  },
  button: {
    backgroundColor: '#007bff',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 4,
    minWidth: 100,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default FileViewer; 
