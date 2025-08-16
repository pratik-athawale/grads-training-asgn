import java.util.LinkedList;

class Entry<K, V> {
    K key;
    V value;

    Entry<K,V> next;
    Entry(K key, V value, Entry<K,V> next){
        this.key = key;
        this.value = value;
        this.next = next;
    }
}

public class MyHashMap<K, V> {
    private static final int DEFAULT_CAPACITY = 16;
    private LinkedList<Entry<K, V>>[] table;
    private int size;
    Entry<K,V> dummyHead, tail;

    public MyHashMap(Entry<K,V> dummyHead, Entry<K,V> tail) {
        table = new LinkedList[DEFAULT_CAPACITY];
        size = 0;
        this.dummyHead = dummyHead;
        this.tail = tail;
        // dummyHead = new Entry<>();
    }

    public void put(K key, V value) {
        int index = getIndex(key);
        LinkedList<Entry<K, V>> bucket = table[index];

        if (bucket == null) {
            bucket = new LinkedList<>();
            table[index] = bucket;
        }

        for (Entry<K, V> entry : bucket) {
            if (entry.key.equals(key)) {
                entry.value = value;
                return;
            }
        }

        Entry<K,V> newEntry = new Entry<>(key, value,null);
        tail.next = newEntry;
        tail = newEntry;

        bucket.add(newEntry);
        size++;
    }

    public V get(K key) {
        int index = getIndex(key);
        LinkedList<Entry<K, V>> bucket = table[index];

        if (bucket != null) {
            for (Entry<K, V> entry : bucket) {
                if (entry.key.equals(key)) {
                    return entry.value;
                }
            }
        }

        return null;
    }

    public boolean isEmpty() {
        return size == 0;
    }

    private int getIndex(K key) {
        int hashCode = key.hashCode();
        return hashCode % table.length;
    }

    public void entrySet()
    {
        System.out.println("\nmap entries in order : ");
        Entry<K,V> curr = dummyHead.next;
        while (curr != null)
        {
            System.out.println(curr.key + ", " + curr.value);
            curr = curr.next;
        }
    }

    public static void main(String[] args) {
        Entry<String, Integer> dummyHead = new Entry<String, Integer>("zero", 0, null);
        Entry<String, Integer> tail = dummyHead;
        MyHashMap<String, Integer> map = new MyHashMap<>(dummyHead, tail);
        map.put("one", 1);
        map.put("two", 2);
        map.put("three", 3);
        map.put("six", 6);
        map.put("four", 4);
        map.put("five", 5);

        System.out.println("Is the map empty? " + map.isEmpty());
        System.out.println("Value for key 'two': " + map.get("two"));
        System.out.println("Value for key 'four': " + map.get("four"));

        map.entrySet();

    }
}